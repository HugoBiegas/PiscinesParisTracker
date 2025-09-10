// Variables globales
let map;
let userMarker;
let poolMarkers = [];
let currentUserPosition = null;
let selectedDistance = null;
let addressTimeout = null;

// Initialisation de la carte au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initMap();
    displayAllPoolsOnMap();
    setupEventListeners();
    setupAddressAutocomplete();
});

// Initialisation de la carte Leaflet
function initMap() {
    // Centre sur Paris
    map = L.map('map').setView([48.8566, 2.3522], 12);
    
    // Ajout du layer OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Écouter la touche Enter dans le champ d'adresse
    document.getElementById('addressInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchAddress();
            hideSuggestions();
        }
    });
    
    // Cacher les suggestions quand on clique ailleurs
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#addressInput') && !e.target.closest('#addressSuggestions')) {
            hideSuggestions();
        }
    });
}

// Configuration de l'autocomplétion d'adresse
function setupAddressAutocomplete() {
    const input = document.getElementById('addressInput');
    
    input.addEventListener('input', function() {
        const value = this.value.trim();
        
        // Clear previous timeout
        if (addressTimeout) {
            clearTimeout(addressTimeout);
        }
        
        if (value.length < 3) {
            hideSuggestions();
            return;
        }
        
        // Debounce de 300ms
        addressTimeout = setTimeout(() => {
            fetchAddressSuggestions(value);
        }, 300);
    });
}

// Récupérer les suggestions d'adresse
async function fetchAddressSuggestions(query) {
    // Ajouter ", Paris" si pas déjà présent
    const searchQuery = query.toLowerCase().includes('paris') ? query : `${query}, Paris, France`;
    
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5&countrycodes=fr&viewbox=2.2,48.8,2.5,48.95&bounded=1`);
        const data = await response.json();
        
        if (data && data.length > 0) {
            displaySuggestions(data);
        } else {
            hideSuggestions();
        }
    } catch (error) {
        console.error('Erreur lors de la récupération des suggestions:', error);
        hideSuggestions();
    }
}

// Afficher les suggestions
function displaySuggestions(suggestions) {
    const container = document.getElementById('addressSuggestions');
    
    container.innerHTML = suggestions.map(suggestion => {
        const parts = suggestion.display_name.split(',');
        const mainText = parts.slice(0, 2).join(', ');
        const secondaryText = parts.slice(2, 4).join(', ');
        
        return `
            <div class="suggestion-item px-4 py-3 hover:bg-gray-100 cursor-pointer transition-colors"
                 onclick="selectSuggestion(${suggestion.lat}, ${suggestion.lon}, '${suggestion.display_name.replace(/'/g, "\\'")}')">
                <div class="font-medium text-gray-800">${mainText}</div>
                <div class="text-sm text-gray-500">${secondaryText}</div>
            </div>
        `;
    }).join('');
    
    container.classList.remove('hidden');
}

// Cacher les suggestions
function hideSuggestions() {
    document.getElementById('addressSuggestions').classList.add('hidden');
}

// Sélectionner une suggestion
function selectSuggestion(lat, lon, displayName) {
    document.getElementById('addressInput').value = displayName;
    hideSuggestions();
    updateUserPosition(lat, lon);
    showNotification('Adresse sélectionnée', 'success');
}

// Afficher toutes les piscines sur la carte
function displayAllPoolsOnMap() {
    poolsData.forEach(pool => {
        const marker = createPoolMarker(pool);
        poolMarkers.push(marker);
    });
    
    // Afficher le nombre total de piscines
    document.getElementById('poolCount').textContent = `${poolsData.length} piscines municipales`;
}

// Créer un marqueur pour une piscine
function createPoolMarker(pool) {
    const icon = L.divIcon({
        className: 'custom-pool-marker',
        html: `<div style="background: #3b82f6; width: 30px; height: 30px; border-radius: 50%; 
                border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); 
                display: flex; align-items: center; justify-content: center;">
                <i class="fas fa-swimmer" style="color: white; font-size: 14px;"></i>
               </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    
    const marker = L.marker([pool.lat, pool.lng], { icon: icon })
        .addTo(map)
        .bindPopup(createPopupContent(pool));
    
    marker.poolData = pool;
    
    return marker;
}

// Créer le contenu du popup (avec fond blanc)
function createPopupContent(pool) {
    return `
        <div class="pool-popup bg-white">
            <h3 class="font-bold text-lg mb-2 text-gray-800">${pool.name}</h3>
            <p class="text-sm text-gray-600 mb-2">
                <i class="fas fa-map-marker-alt text-blue-500"></i> ${pool.address}
            </p>
            <p class="text-xs text-gray-500 mb-2">
                <span class="inline-block bg-gray-100 px-2 py-1 rounded">${pool.district} arr.</span>
                ${pool.phone ? `<span class="ml-2"><i class="fas fa-phone text-gray-400"></i> ${pool.phone}</span>` : ''}
            </p>
            <div class="text-xs mb-2 text-gray-700">
                <strong>Bassins:</strong> ${pool.basins}
            </div>
            ${pool.features.length > 0 ? `
                <div class="text-xs mb-3 text-gray-700">
                    <strong>Services:</strong>
                    <div class="flex flex-wrap gap-1 mt-1">
                        ${pool.features.map(f => `<span class="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">${f}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
            <div class="flex gap-2 mt-3 pt-3 border-t border-gray-200">
                <a href="${getFullUrl(pool.link)}" target="_blank" 
                   class="flex-1 text-center bg-blue-500 text-white px-3 py-1.5 rounded text-xs hover:bg-blue-600 transition-colors">
                    <i class="fas fa-info-circle"></i> Détails
                </a>
                <button onclick="getDirections(${pool.lat}, ${pool.lng})" 
                        class="flex-1 bg-green-500 text-white px-3 py-1.5 rounded text-xs hover:bg-green-600 transition-colors">
                    <i class="fas fa-route"></i> Itinéraire
                </button>
            </div>
        </div>
    `;
}

// Obtenir la position actuelle de l'utilisateur
function getCurrentLocation() {
    showLoading(true);
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                updateUserPosition(lat, lng);
                showNotification('Position trouvée avec succès', 'success');
                showLoading(false);
            },
            (error) => {
                showLoading(false);
                let errorMessage = 'Erreur de géolocalisation';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Géolocalisation refusée. Vérifiez vos paramètres.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Position indisponible.';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Délai de géolocalisation dépassé.';
                        break;
                }
                showNotification(errorMessage, 'error');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    } else {
        showLoading(false);
        showNotification('La géolocalisation n\'est pas supportée par votre navigateur.', 'error');
    }
}

// Rechercher une adresse
async function searchAddress() {
    const address = document.getElementById('addressInput').value.trim();
    
    if (!address) {
        showNotification('Veuillez entrer une adresse', 'warning');
        return;
    }
    
    showLoading(true);
    hideSuggestions();
    
    // Ajouter ", Paris" si pas déjà présent
    const searchQuery = address.toLowerCase().includes('paris') ? address : `${address}, Paris, France`;
    
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=1&countrycodes=fr`);
        const data = await response.json();
        
        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lng = parseFloat(data[0].lon);
            
            // Vérifier que c'est bien dans Paris ou proche
            if (lat >= 48.815 && lat <= 48.902 && lng >= 2.225 && lng <= 2.470) {
                updateUserPosition(lat, lng);
                showNotification('Adresse trouvée', 'success');
            } else {
                showNotification('Cette adresse semble être en dehors de Paris', 'warning');
            }
        } else {
            showNotification('Adresse non trouvée. Essayez d\'être plus précis.', 'error');
        }
    } catch (error) {
        console.error('Erreur de géocodage:', error);
        showNotification('Erreur lors de la recherche de l\'adresse.', 'error');
    } finally {
        showLoading(false);
    }
}

// Mettre à jour la position de l'utilisateur
function updateUserPosition(lat, lng) {
    currentUserPosition = { lat, lng };
    
    // Supprimer l'ancien marqueur s'il existe
    if (userMarker) {
        map.removeLayer(userMarker);
    }
    
    // Créer un nouveau marqueur pour l'utilisateur
    const userIcon = L.divIcon({
        className: 'user-location-marker',
        html: `<div class="user-location-marker"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });
    
    userMarker = L.marker([lat, lng], { icon: userIcon })
        .addTo(map)
        .bindPopup('<strong>Votre position</strong>')
        .openPopup();
    
    // Centrer la carte sur la position
    map.setView([lat, lng], 14);
    
    // Calculer et afficher les piscines les plus proches
    displayNearestPools();
}

// Calculer la distance entre deux points (formule de Haversine)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Rayon de la Terre en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// Afficher les piscines les plus proches
function displayNearestPools() {
    if (!currentUserPosition) return;
    
    // Calculer les distances pour toutes les piscines
    const poolsWithDistance = poolsData.map(pool => {
        const distance = calculateDistance(
            currentUserPosition.lat, 
            currentUserPosition.lng,
            pool.lat, 
            pool.lng
        );
        return { ...pool, distance };
    });
    
    // Trier par distance
    poolsWithDistance.sort((a, b) => a.distance - b.distance);
    
    // Filtrer si une distance est sélectionnée
    let filteredPools = poolsWithDistance;
    if (selectedDistance) {
        filteredPools = poolsWithDistance.filter(pool => pool.distance <= selectedDistance);
    }
    
    // Afficher la liste
    displayPoolsList(filteredPools);
    
    // Mettre à jour les marqueurs sur la carte
    updateMapMarkers(filteredPools);
    
    // Mettre à jour le compteur
    document.getElementById('poolCount').textContent = `${filteredPools.length} piscine${filteredPools.length > 1 ? 's' : ''} trouvée${filteredPools.length > 1 ? 's' : ''}`;
}

// Afficher la liste des piscines
function displayPoolsList(pools) {
    const listContainer = document.getElementById('poolsList');
    
    if (pools.length === 0) {
        listContainer.innerHTML = `
            <div class="p-8 text-center text-gray-500">
                <i class="fas fa-search text-6xl mb-4 text-gray-300"></i>
                <p class="font-semibold">Aucune piscine trouvée</p>
                <p class="text-sm mt-2">Essayez d'élargir votre recherche</p>
            </div>
        `;
        return;
    }
    
    listContainer.innerHTML = pools.map((pool, index) => {
        const distanceClass = getDistanceClass(pool.distance);
        const isNearest = index === 0;
        const walkTime = Math.round(pool.distance * 12); // Estimation: 5 km/h de marche
        const bikeTime = Math.round(pool.distance * 4); // Estimation: 15 km/h en vélo
        
        return `
            <div class="pool-card ${isNearest ? 'nearest' : ''} p-4 border-b hover:bg-gray-50 cursor-pointer pool-card-enter"
                 onclick="focusOnPool(${pool.lat}, ${pool.lng})">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-semibold text-sm flex items-center">
                        ${isNearest ? '<i class="fas fa-star text-green-500 mr-1"></i>' : ''}
                        ${pool.name}
                    </h3>
                    <span class="distance-badge ${distanceClass}">
                        ${pool.distance.toFixed(1)} km
                    </span>
                </div>
                
                <p class="text-xs text-gray-600 mb-2">
                    <i class="fas fa-map-marker-alt text-gray-400"></i> ${pool.address}
                </p>
                
                <div class="flex items-center gap-3 text-xs text-gray-500 mb-2">
                    <span><i class="fas fa-walking"></i> ~${walkTime} min</span>
                    <span><i class="fas fa-bicycle"></i> ~${bikeTime} min</span>
                    <span class="bg-gray-100 px-2 py-0.5 rounded">${pool.district} arr.</span>
                </div>
                
                ${pool.features.slice(0, 3).map(f => 
                    `<span class="inline-block text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded mr-1 mb-1">${f}</span>`
                ).join('')}
                
                <div class="flex gap-2 mt-2">
                    <a href="${getFullUrl(pool.link)}" target="_blank" 
                       class="flex-1 text-center bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs hover:bg-blue-200 transition-colors">
                        <i class="fas fa-info-circle"></i> Détails
                    </a>
                    <button onclick="event.stopPropagation(); getDirections(${pool.lat}, ${pool.lng})" 
                            class="flex-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs hover:bg-green-200 transition-colors">
                        <i class="fas fa-route"></i> Itinéraire
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Obtenir la classe CSS selon la distance
function getDistanceClass(distance) {
    if (distance < 0.5) return 'very-close';
    if (distance < 1) return 'close';
    if (distance < 2) return 'medium';
    return 'far';
}

// Mettre à jour les marqueurs sur la carte
function updateMapMarkers(pools) {
    // Réinitialiser tous les marqueurs
    poolMarkers.forEach(marker => {
        const pool = marker.poolData;
        const isVisible = pools.some(p => p.id === pool.id);
        
        if (isVisible) {
            marker.setOpacity(1);
            
            // Mettre en évidence la piscine la plus proche
            if (pools[0] && pools[0].id === pool.id) {
                marker.setIcon(L.divIcon({
                    className: 'custom-pool-marker',
                    html: `<div style="background: #10b981; width: 35px; height: 35px; border-radius: 50%; 
                            border: 3px solid white; box-shadow: 0 3px 10px rgba(0,0,0,0.4); 
                            display: flex; align-items: center; justify-content: center;
                            animation: pulse 2s ease-in-out infinite;">
                            <i class="fas fa-swimmer" style="color: white; font-size: 16px;"></i>
                           </div>`,
                    iconSize: [35, 35],
                    iconAnchor: [17.5, 17.5]
                }));
            } else {
                // Réinitialiser l'icône normale
                marker.setIcon(L.divIcon({
                    className: 'custom-pool-marker',
                    html: `<div style="background: #3b82f6; width: 30px; height: 30px; border-radius: 50%; 
                            border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); 
                            display: flex; align-items: center; justify-content: center;">
                            <i class="fas fa-swimmer" style="color: white; font-size: 14px;"></i>
                           </div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                }));
            }
        } else {
            marker.setOpacity(0.3);
        }
    });
}

// Centrer la carte sur une piscine
function focusOnPool(lat, lng) {
    map.setView([lat, lng], 16);
    
    // Trouver et ouvrir le popup du marqueur correspondant
    const marker = poolMarkers.find(m => 
        Math.abs(m.poolData.lat - lat) < 0.0001 && 
        Math.abs(m.poolData.lng - lng) < 0.0001
    );
    
    if (marker) {
        marker.openPopup();
    }
}

// Obtenir l'itinéraire vers une piscine
function getDirections(lat, lng) {
    if (currentUserPosition) {
        // Ouvrir Google Maps avec l'itinéraire
        const url = `https://www.google.com/maps/dir/${currentUserPosition.lat},${currentUserPosition.lng}/${lat},${lng}`;
        window.open(url, '_blank');
    } else {
        // Si pas de position utilisateur, demander l'adresse de départ
        const origin = prompt("Entrez votre adresse de départ:");
        if (origin) {
            const url = `https://www.google.com/maps/dir/${encodeURIComponent(origin)}/${lat},${lng}`;
            window.open(url, '_blank');
        }
    }
}

// Filtrer par distance
function filterByDistance(distance) {
    if (!currentUserPosition) {
        showNotification('Veuillez d\'abord entrer une adresse ou utiliser votre position', 'warning');
        return;
    }
    
    selectedDistance = distance;
    displayNearestPools();
    
    // Mettre à jour l'affichage des boutons de filtre
    document.querySelectorAll('button[onclick^="filterByDistance"]').forEach(btn => {
        btn.classList.remove('bg-blue-200');
        btn.classList.add('bg-blue-100');
    });
    event.target.classList.remove('bg-blue-100');
    event.target.classList.add('bg-blue-200');
}

// Afficher toutes les piscines
function showAllPools() {
    selectedDistance = null;
    
    if (currentUserPosition) {
        displayNearestPools();
    } else {
        // Réinitialiser l'affichage
        document.getElementById('poolsList').innerHTML = `
            <div class="p-8 text-center text-gray-500">
                <i class="fas fa-map-location-dot text-6xl mb-4 text-gray-300"></i>
                <p class="font-semibold">Entrez une adresse ou utilisez votre position</p>
                <p class="text-sm mt-2">Les piscines s'afficheront par ordre de proximité</p>
            </div>
        `;
        
        // Réinitialiser tous les marqueurs
        poolMarkers.forEach(marker => {
            marker.setOpacity(1);
            // Réinitialiser l'icône normale pour tous
            marker.setIcon(L.divIcon({
                className: 'custom-pool-marker',
                html: `<div style="background: #3b82f6; width: 30px; height: 30px; border-radius: 50%; 
                        border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); 
                        display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-swimmer" style="color: white; font-size: 14px;"></i>
                       </div>`,
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            }));
        });
        
        document.getElementById('poolCount').textContent = `${poolsData.length} piscines municipales`;
    }
    
    // Réinitialiser les boutons de filtre
    document.querySelectorAll('button[onclick^="filterByDistance"]').forEach(btn => {
        btn.classList.remove('bg-blue-200');
        btn.classList.add('bg-blue-100');
    });
}

// Afficher/cacher le spinner de chargement
function showLoading(show) {
    const spinner = document.getElementById('loadingSpinner');
    if (show) {
        spinner.classList.remove('hidden');
    } else {
        spinner.classList.add('hidden');
    }
}

// Afficher une notification
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in max-w-sm`;
    
    // Définir la couleur selon le type
    switch(type) {
        case 'success':
            notification.classList.add('bg-green-500', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-500', 'text-white');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-500', 'text-white');
            break;
        default:
            notification.classList.add('bg-blue-500', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'} mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Style pour l'animation de notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slide-in {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    .animate-slide-in {
        animation: slide-in 0.3s ease-out;
        transition: all 0.3s ease-out;
    }
    
    /* Style pour les suggestions d'adresse */
    .suggestion-item:hover {
        background-color: #f3f4f6;
    }
    
    .suggestion-item:first-child {
        border-top-left-radius: 0.5rem;
        border-top-right-radius: 0.5rem;
    }
    
    .suggestion-item:last-child {
        border-bottom-left-radius: 0.5rem;
        border-bottom-right-radius: 0.5rem;
    }
`;
document.head.appendChild(style);