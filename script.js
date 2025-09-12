// Variables globales
let map;
let userMarker;
let poolMarkers = [];
let currentUserPosition = null;
let selectedDistance = null;
let addressTimeout = null;
let isSearching = false;
let lastSearchValue = '';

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
            e.preventDefault();
            searchAddress();
            hideSuggestions();
        }
    });
    
    // Cacher les suggestions quand on clique ailleurs
    document.addEventListener('click', function(e) {
        // Ne pas cacher si on clique sur le champ ou les suggestions
        if (!e.target.closest('#addressInput') && !e.target.closest('#addressSuggestions')) {
            // Petit délai pour permettre le clic sur une suggestion
            setTimeout(() => {
                if (!isSearching) {
                    hideSuggestions();
                }
            }, 200);
        }
    });
}

// Configuration de l'autocomplétion d'adresse AMELIOREE
function setupAddressAutocomplete() {
    const input = document.getElementById('addressInput');
    const suggestionsContainer = document.getElementById('addressSuggestions');
    
    // Afficher le message initial au focus
    input.addEventListener('focus', function() {
        const value = this.value.trim();
        
        if (value.length === 0) {
            showInitialMessage();
        } else if (value.length < 3) {
            showMinCharMessage(value.length);
        } else if (value !== lastSearchValue) {
            // Relancer la recherche si la valeur a changé
            handleInputChange(value);
        }
    });
    
    // Gérer la saisie
    input.addEventListener('input', function() {
        const value = this.value.trim();
        
        // Afficher le bon message selon la longueur
        if (value.length === 0) {
            showInitialMessage();
            return;
        } else if (value.length < 3) {
            showMinCharMessage(value.length);
            return;
        }
        
        // Lancer la recherche
        handleInputChange(value);
    });
}

// Gérer le changement d'input avec debounce de 2 secondes
function handleInputChange(value) {
    // Annuler la recherche précédente
    if (addressTimeout) {
        clearTimeout(addressTimeout);
    }
    
    // Afficher le spinner immédiatement
    showLoadingMessage();
    
    // Sauvegarder la valeur de recherche
    lastSearchValue = value;
    
    // Lancer la recherche après 2 secondes
    addressTimeout = setTimeout(() => {
        fetchAddressSuggestions(value);
    }, 2000);
}

// Afficher le message initial
function showInitialMessage() {
    const container = document.getElementById('addressSuggestions');
    container.innerHTML = `
        <div class="px-4 py-3 text-gray-500 text-sm">
            <i class="fas fa-keyboard mr-2"></i>
            Entrez au moins 3 caractères pour lancer la recherche
        </div>
    `;
    container.classList.remove('hidden');
}

// Afficher le message pour moins de 3 caractères
function showMinCharMessage(currentLength) {
    const container = document.getElementById('addressSuggestions');
    const remaining = 3 - currentLength;
    container.innerHTML = `
        <div class="px-4 py-3 text-gray-500 text-sm">
            <i class="fas fa-info-circle mr-2 text-blue-400"></i>
            Encore ${remaining} caractère${remaining > 1 ? 's' : ''} pour lancer la recherche
        </div>
    `;
    container.classList.remove('hidden');
}

// Afficher le message de chargement
function showLoadingMessage() {
    const container = document.getElementById('addressSuggestions');
    container.innerHTML = `
        <div class="px-4 py-3 text-gray-600 text-sm flex items-center">
            <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-3"></div>
            <span>Recherche en cours...</span>
        </div>
    `;
    container.classList.remove('hidden');
    isSearching = true;
}

// Récupérer les suggestions d'adresse AMELIOREE
async function fetchAddressSuggestions(query) {
    isSearching = true;
    
    try {
        // Plusieurs stratégies de recherche pour améliorer les résultats
        let data = [];
        
        // Stratégie 1 : Recherche avec "Paris" ajouté
        let searchQuery = query;
        if (!query.toLowerCase().includes('paris')) {
            searchQuery = `${query}, Paris`;
        }
        
        let response = await fetch(
            `https://nominatim.openstreetmap.org/search?` + 
            `format=json&` +
            `q=${encodeURIComponent(searchQuery)}&` +
            `limit=5&` +
            `countrycodes=fr&` +
            `addressdetails=1&` +
            `accept-language=fr`
        );
        
        if (response.ok) {
            data = await response.json();
        }
        
        // Si pas de résultats avec Paris, essayer sans
        if ((!data || data.length === 0) && searchQuery !== query) {
            response = await fetch(
                `https://nominatim.openstreetmap.org/search?` + 
                `format=json&` +
                `q=${encodeURIComponent(query)}&` +
                `limit=5&` +
                `countrycodes=fr&` +
                `addressdetails=1&` +
                `accept-language=fr`
            );
            
            if (response.ok) {
                data = await response.json();
            }
        }
        
        // Si toujours pas de résultats, essayer avec "France"
        if (!data || data.length === 0) {
            searchQuery = `${query}, France`;
            response = await fetch(
                `https://nominatim.openstreetmap.org/search?` + 
                `format=json&` +
                `q=${encodeURIComponent(searchQuery)}&` +
                `limit=5&` +
                `addressdetails=1&` +
                `accept-language=fr`
            );
            
            if (response.ok) {
                data = await response.json();
            }
        }
        
        if (data && data.length > 0) {
            // Filtrer et prioriser les résultats parisiens
            const parisResults = data.filter(item => {
                const displayName = item.display_name.toLowerCase();
                return displayName.includes('paris') || 
                       displayName.includes('île-de-france');
            });
            
            const otherResults = data.filter(item => {
                const displayName = item.display_name.toLowerCase();
                return !displayName.includes('paris') && 
                       !displayName.includes('île-de-france');
            });
            
            // Combiner les résultats (Paris en premier)
            const combinedResults = [...parisResults, ...otherResults].slice(0, 5);
            
            if (combinedResults.length > 0) {
                displaySuggestions(combinedResults);
            } else {
                showNoResultsMessage();
            }
        } else {
            showNoResultsMessage();
        }
    } catch (error) {
        console.error('Erreur lors de la récupération des suggestions:', error);
        showErrorMessage();
    } finally {
        isSearching = false;
    }
}

// Afficher un message d'erreur
function showErrorMessage() {
    const container = document.getElementById('addressSuggestions');
    container.innerHTML = `
        <div class="px-4 py-3 text-red-500 text-sm">
            <i class="fas fa-exclamation-triangle mr-2"></i>
            Erreur de connexion. Veuillez réessayer.
        </div>
    `;
    container.classList.remove('hidden');
}

// Afficher le message "aucun résultat"
function showNoResultsMessage() {
    const container = document.getElementById('addressSuggestions');
    container.innerHTML = `
        <div class="px-4 py-3 text-gray-500 text-sm">
            <i class="fas fa-search-minus mr-2"></i>
            Aucune adresse trouvée. Essayez d'être plus précis ou vérifiez l'orthographe.
        </div>
    `;
    container.classList.remove('hidden');
}

// Afficher les suggestions AMELIOREE
function displaySuggestions(suggestions) {
    const container = document.getElementById('addressSuggestions');
    
    container.innerHTML = suggestions.map((suggestion, index) => {
        // Formater l'adresse de manière plus lisible
        const parts = suggestion.display_name.split(',');
        let mainText = '';
        let secondaryText = '';
        
        // Essayer d'extraire l'adresse principale
        if (suggestion.address) {
            const addr = suggestion.address;
            mainText = [
                addr.house_number,
                addr.road || addr.pedestrian || addr.footway,
                addr.suburb || addr.neighbourhood
            ].filter(Boolean).join(' ');
            
            if (!mainText) {
                mainText = parts[0];
            }
            
            secondaryText = [
                addr.postcode,
                addr.city || addr.town || addr.municipality || 'Paris',
                addr.state
            ].filter(Boolean).join(', ');
        } else {
            mainText = parts.slice(0, 2).join(', ').trim();
            secondaryText = parts.slice(2, 4).join(', ').trim();
        }
        
        // Échapper les caractères spéciaux
        const escapedDisplayName = suggestion.display_name.replace(/'/g, "\\'").replace(/"/g, '\\"');
        
        // Indiquer si c'est à Paris
        const isParis = suggestion.display_name.toLowerCase().includes('paris');
        
        return `
            <div class="suggestion-item px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors ${index === 0 ? 'bg-gray-50' : ''}"
                 data-lat="${suggestion.lat}"
                 data-lon="${suggestion.lon}"
                 data-display-name="${escapedDisplayName}"
                 onclick="selectSuggestion(${suggestion.lat}, ${suggestion.lon}, '${escapedDisplayName}')">
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <div class="font-medium text-gray-800">${mainText}</div>
                        ${secondaryText ? `<div class="text-sm text-gray-500 mt-1">${secondaryText}</div>` : ''}
                    </div>
                    ${isParis ? '<span class="ml-2 text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">Paris</span>' : ''}
                </div>
            </div>
        `;
    }).join('');
    
    container.classList.remove('hidden');
}

// Cacher les suggestions
function hideSuggestions() {
    const container = document.getElementById('addressSuggestions');
    container.classList.add('hidden');
    container.innerHTML = '';
    isSearching = false;
}

// Sélectionner une suggestion AMELIOREE
function selectSuggestion(lat, lon, displayName) {
    // Annuler toute recherche en cours
    if (addressTimeout) {
        clearTimeout(addressTimeout);
    }
    
    // Nettoyer le nom d'affichage
    const cleanDisplayName = displayName.replace(/\\'/g, "'").replace(/\\"/g, '"');
    
    document.getElementById('addressInput').value = cleanDisplayName;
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

// Rechercher une adresse AMELIOREE
async function searchAddress() {
    const address = document.getElementById('addressInput').value.trim();
    
    if (!address) {
        showNotification('Veuillez entrer une adresse', 'warning');
        return;
    }
    
    showLoading(true);
    hideSuggestions();
    
    try {
        // Essayer plusieurs variantes pour améliorer les chances de trouver
        let searchQueries = [
            address,
            `${address}, Paris`,
            `${address}, Paris, France`,
            `${address}, France`
        ];
        
        let data = null;
        
        for (let searchQuery of searchQueries) {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?` +
                `format=json&` +
                `q=${encodeURIComponent(searchQuery)}&` +
                `limit=1&` +
                `countrycodes=fr&` +
                `addressdetails=1&` +
                `accept-language=fr`
            );
            
            if (response.ok) {
                const result = await response.json();
                if (result && result.length > 0) {
                    data = result;
                    break;
                }
            }
        }
        
        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lng = parseFloat(data[0].lon);
            
            updateUserPosition(lat, lng);
            
            // Vérifier si c'est dans Paris
            if (lat >= 48.815 && lat <= 48.902 && lng >= 2.225 && lng <= 2.470) {
                showNotification('Adresse trouvée à Paris', 'success');
            } else {
                const displayName = data[0].display_name.toLowerCase();
                if (displayName.includes('île-de-france') || displayName.includes('france')) {
                    showNotification('Adresse trouvée (hors Paris)', 'warning');
                } else {
                    showNotification('Adresse trouvée', 'success');
                }
            }
        } else {
            showNotification('Adresse non trouvée. Essayez l\'autocomplétion pour de meilleurs résultats.', 'error');
        }
    } catch (error) {
        console.error('Erreur de géocodage:', error);
        showNotification('Erreur lors de la recherche. Veuillez réessayer.', 'error');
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
        background-color: #dbeafe !important;
    }
    
    .suggestion-item:first-child {
        border-top-left-radius: 0.5rem;
        border-top-right-radius: 0.5rem;
    }
    
    .suggestion-item:last-child {
        border-bottom-left-radius: 0.5rem;
        border-bottom-right-radius: 0.5rem;
    }
    
    /* Animation du spinner */
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .animate-spin {
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(style);