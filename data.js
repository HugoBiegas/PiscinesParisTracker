// Base de données complète des 41 piscines municipales de Paris
// Coordonnées GPS vérifiées et corrigées
const poolsData = [
    // Paris Centre (1er arrondissement)
    {
        id: 1,
        name: "Piscine Suzanne Berlioux",
        address: "10 place de la rotonde Forum des halles",
        district: "1er",
        lat: 48.862644,
        lng: 2.343597,
        phone: "01 42 36 98 44",
        link: "/lieux/piscine-suzanne-berlioux-les-halles-2916",
        basins: "Bassin olympique de 50m (8 couloirs)",
        features: ["Bassin olympique", "Cours d'aquagym", "Nocturnes jusqu'à 23h45"],
        price: "5,10€"
    },
    
    // 4e arrondissement
    {
        id: 2,
        name: "Piscine Marie-Marvingt",
        address: "16 rue du renard",
        district: "4e",
        lat: 48.859406,
        lng: 2.352479,
        phone: "01 42 72 29 45",
        link: "/lieux/piscine-marie-marvingt-2",
        basins: "Bassin de 25m",
        features: ["Cours de natation", "Aquagym"],
        price: "3,50€"
    },
    
    // 5e arrondissement
    {
        id: 3,
        name: "Espace Sportif Pontoise",
        address: "19, rue de Pontoise",
        district: "5e",
        lat: 48.848969,
        lng: 2.351425,
        phone: "01 55 42 77 88",
        link: "/lieux/espace-sportif-pontoise-2918",
        basins: "Bassin de 33m (6 couloirs)",
        features: ["Architecture Art Déco", "Squash", "Fitness", "Monument historique"],
        price: "5,20€"
    },
    {
        id: 4,
        name: "Piscine Jean Taris",
        address: "16, rue Thouin",
        district: "5e",
        lat: 48.844744,
        lng: 2.347994,
        phone: "01 43 25 54 03",
        link: "/lieux/piscine-jean-taris-3325",
        basins: "Bassin de 25m + bassin d'apprentissage 15m",
        features: ["Cours enfants", "Aquagym", "Bébés nageurs"],
        price: "3,50€"
    },
    
    // 6e arrondissement
    {
        id: 5,
        name: "Piscine Saint-Germain",
        address: "12, rue Lobineau",
        district: "6e",
        lat: 48.851783,
        lng: 2.335896,
        phone: "01 43 29 08 15",
        link: "/lieux/piscine-saint-germain-2919",
        basins: "Bassin de 25m",
        features: ["Cours de natation", "Aquagym"],
        price: "3,50€"
    },
    
    // 8e arrondissement
    {
        id: 6,
        name: "Piscine Jacqueline Auriol",
        address: "7 Allée Louis de Funès",
        district: "8e",
        lat: 48.876242,
        lng: 2.306259,
        phone: "01 45 61 04 55",
        link: "/lieux/piscine-jacqueline-auriol-17349",
        basins: "Bassin de 25m",
        features: ["Cours adultes", "Aquabike"],
        price: "3,50€"
    },
    
    // 9e arrondissement
    {
        id: 7,
        name: "Piscine Paul Valeyre",
        address: "24, rue Marguerite de Rochechouart",
        district: "9e",
        lat: 48.877967,
        lng: 2.345022,
        phone: "01 42 85 27 17",
        link: "/lieux/piscine-paul-valeyre-2921",
        basins: "Bassin de 25m",
        features: ["Aquagym", "Bébés nageurs"],
        price: "3,50€"
    },
    {
        id: 8,
        name: "Piscine Georges Drigny",
        address: "18, rue Bochart de Saron",
        district: "9e",
        lat: 48.882035,
        lng: 2.342222,
        phone: "01 48 78 16 19",
        link: "/lieux/piscine-georges-drigny-2920",
        basins: "Bassin de 25m",
        features: ["Cours de natation"],
        price: "3,50€"
    },
    
    // 10e arrondissement
    {
        id: 9,
        name: "Piscine Château-Landon",
        address: "31, rue du château-Landon",
        district: "10e",
        lat: 48.883241,
        lng: 2.363789,
        phone: "01 42 39 21 15",
        link: "/lieux/piscine-chateau-landon-2923",
        basins: "Bassin de 10m",
        features: ["Petit bassin", "1ère piscine couverte de France (1884)"],
        price: "3,50€"
    },
    {
        id: 10,
        name: "Piscine Catherine Lagatu",
        address: "155 avenue Parmentier",
        district: "10e",
        lat: 48.871547,
        lng: 2.369714,
        phone: "01 43 55 09 16",
        link: "/lieux/piscine-catherine-lagatu-5041",
        basins: "Bassin de 25m",
        features: ["Monument historique", "Art Déco"],
        price: "3,50€"
    },
    
    // 11e arrondissement
    {
        id: 11,
        name: "Piscine de la Cour des Lions",
        address: "9, rue Alphonse Baudin",
        district: "11e",
        lat: 48.860545,
        lng: 2.37042,
        phone: "01 43 38 31 20",
        link: "/lieux/piscine-de-la-cour-des-lions-2925",
        basins: "Bassin de 25m",
        features: ["Aquagym", "Cours adultes"],
        price: "3,50€"
    },
    {
        id: 12,
        name: "Piscine Oberkampf",
        address: "160 rue Oberkampf",
        district: "11e",
        lat: 48.8665,
        lng: 2.3818,
        phone: "01 43 55 57 58",
        link: "/lieux/piscine-oberkampf-3020",
        basins: "Bassin de 25m",
        features: ["Monument historique", "Architecture remarquable"],
        price: "3,50€"
    },
    {
        id: 13,
        name: "Piscine Georges Rigal",
        address: "115, boulevard de Charonne",
        district: "11e",
        lat: 48.856603,
        lng: 2.393869,
        phone: "01 43 73 82 35",
        link: "/lieux/piscine-georges-rigal-2924",
        basins: "Bassin de 25m + bassin de 12,5m",
        features: ["Deux bassins", "Cours enfants"],
        price: "3,50€"
    },
    
    // 12e arrondissement
    {
        id: 14,
        name: "Piscine Jean Boiteux",
        address: "13, rue Hénard",
        district: "12e",
        lat: 48.842147,
        lng: 2.389398,
        phone: "01 43 43 06 69",
        link: "/lieux/piscine-jean-boiteux-2926",
        basins: "Bassin de 25m + bassin de 15m",
        features: ["Deux bassins", "Aquagym", "Solarium"],
        price: "3,50€"
    },
    {
        id: 15,
        name: "Piscine Roger Le Gall",
        address: "34, boulevard Carnot",
        district: "12e",
        lat: 48.842102,
        lng: 2.412932,
        phone: "01 44 73 81 12",
        link: "/lieux/piscine-roger-le-gall-2950",
        basins: "Bassin olympique de 50m + bassin de 12,5m",
        features: ["Bassin olympique", "Solarium", "Créneaux naturistes", "Bassin découvrable"],
        price: "3,50€"
    },
    
    // 13e arrondissement
    {
        id: 16,
        name: "Piscine de la Butte aux Cailles",
        address: "5, place Paul Verlaine",
        district: "13e",
        lat: 48.82743,
        lng: 2.352482,
        phone: "01 45 89 60 05",
        link: "/lieux/piscine-de-la-butte-aux-cailles-2927",
        basins: "3 bassins (33m intérieur, 25m et 12m extérieurs)",
        features: ["Monument historique", "Eau de source 28°", "Bain nordique", "Art nouveau"],
        price: "3,50€"
    },
    {
        id: 17,
        name: "Piscine Château des Rentiers",
        address: "184, rue du Château des Rentiers",
        district: "13e",
        lat: 48.830494,
        lng: 2.361998,
        phone: "01 45 86 33 26",
        link: "/lieux/piscine-chateau-des-rentiers-2928",
        basins: "Bassin de 25m",
        features: ["Cours de natation"],
        price: "3,50€"
    },
    {
        id: 18,
        name: "Piscine Joséphine-Baker",
        address: "quai François Mauriac - Quai de la Gare",
        district: "13e",
        lat: 48.833701,
        lng: 2.377854,
        phone: "01 56 61 96 50",
        link: "/lieux/piscine-josephine-baker-2930",
        basins: "Bassin de 25m",
        features: ["Piscine flottante sur Seine", "Solarium 590m²", "Vue panoramique", "Ouverte jours fériés"],
        price: "3,50€"
    },
    {
        id: 19,
        name: "Piscine Dunois",
        address: "70, rue Dunois",
        district: "13e",
        lat: 48.83317,
        lng: 2.366279,
        phone: "01 45 85 52 73",
        link: "/lieux/piscine-dunois-2929",
        basins: "Bassin de 25m",
        features: ["Aquagym", "Cours enfants"],
        price: "3,50€"
    },
    
    // 14e arrondissement
    {
        id: 20,
        name: "Piscine Aspirant Dunand",
        address: "20, rue Saillard",
        district: "14e",
        lat: 48.831665,
        lng: 2.326609,
        phone: "01 45 45 60 86",
        link: "/lieux/piscine-aspirant-dunand-2931",
        basins: "Bassin de 25m",
        features: ["Aquagym", "Cours adultes"],
        price: "3,50€"
    },
    {
        id: 21,
        name: "Piscine Didot",
        address: "22, avenue Georges Lafenestre",
        district: "14e",
        lat: 48.824375,
        lng: 2.309453,
        phone: "01 45 39 89 29",
        link: "/lieux/piscine-didot-2932",
        basins: "Bassin de 25m",
        features: ["Cours de natation"],
        price: "3,50€"
    },
    
    // 15e arrondissement
    {
        id: 22,
        name: "Piscine Keller",
        address: "14, rue de l'Ingénieur Robert-Keller",
        district: "15e",
        lat: 48.847721,
        lng: 2.282485,
        phone: "01 45 77 12 40",
        link: "/lieux/piscine-keller-2936",
        basins: "Bassin olympique de 50m",
        features: ["Bassin olympique", "Toit ouvrant", "Solarium", "Ouverte jours fériés"],
        price: "3,50€"
    },
    {
        id: 23,
        name: "Piscine René et André Mourlon",
        address: "19, rue Gaston de Caillavet",
        district: "15e",
        lat: 48.848888,
        lng: 2.284871,
        phone: "01 45 31 69 26",
        link: "/lieux/piscine-rene-et-andre-mourlon-2938",
        basins: "Bassin de 25m",
        features: ["Cours de natation"],
        price: "3,50€"
    },
    {
        id: 24,
        name: "Piscine Armand Massard",
        address: "66 boulevard du Montparnasse",
        district: "15e",
        lat: 48.842606,
        lng: 2.321962,
        phone: "01 45 38 65 19",
        link: "/lieux/piscine-armand-massard-2933",
        basins: "Bassin de 33m + 2 bassins de 25m et 12,5m",
        features: ["Trois bassins", "Aquagym", "Espace fitness"],
        price: "3,50€"
    },
    {
        id: 25,
        name: "Piscine Blomet",
        address: "17, rue Blomet",
        district: "15e",
        lat: 48.843305,
        lng: 2.307504,
        phone: "01 47 83 35 05",
        link: "/lieux/piscine-blomet-2934",
        basins: "Bassin de 25m",
        features: ["Cours de natation"],
        price: "3,50€"
    },
    {
        id: 26,
        name: "Piscine Emile Anthoine",
        address: "9, rue Jean Rey",
        district: "15e",
        lat: 48.85547,
        lng: 2.291008,
        phone: "01 53 69 61 50",
        link: "/lieux/piscine-emile-anthoine-19201",
        basins: "2 bassins de 25m + bassin ludique",
        features: ["Solarium", "Vue Tour Eiffel", "Bassin ludique"],
        price: "3,50€"
    },
    {
        id: 27,
        name: "Piscine La Plaine",
        address: "13, rue du Général Guillaumat",
        district: "15e",
        lat: 48.828033,
        lng: 2.293328,
        phone: "01 45 32 34 00",
        link: "/lieux/piscine-la-plaine-2937",
        basins: "Bassin de 25m",
        features: ["Aquagym"],
        price: "3,50€"
    },
    
    // 16e arrondissement
    {
        id: 28,
        name: "Piscine d'Auteuil",
        address: "1, Route des Lacs à Passy",
        district: "16e",
        lat: 48.858187,
        lng: 2.261659,
        phone: "01 42 24 07 59",
        link: "/lieux/piscine-d-auteuil-3324",
        basins: "Bassin de 25m + bassin de 15m",
        features: ["Cadre verdoyant", "Deux bassins", "Solarium gazon", "Toit ouvrant"],
        price: "3,50€"
    },
    {
        id: 29,
        name: "Piscine Henry de Montherlant",
        address: "30, boulevard Lannes",
        district: "16e",
        lat: 48.86775,
        lng: 2.272316,
        phone: "01 40 72 28 30",
        link: "/lieux/piscine-henry-de-montherlant-2939",
        basins: "Bassin de 25m + bassin de 15m",
        features: ["Deux bassins", "Aquagym", "Solarium"],
        price: "3,50€"
    },
    
    // 17e arrondissement
    {
        id: 30,
        name: "Piscine Marjorie Gestring (Ex : Piscine Champerret)",
        address: "36, boulevard de Reims",
        district: "17e",
        lat: 48.888555,
        lng: 2.295886,
        phone: "01 47 66 49 98",
        link: "/lieux/piscine-marjorie-gestring-ex-piscine-champerret-2941",
        basins: "Bassin de 25m",
        features: ["Ouvert jours fériés", "Aquagym", "Espaces extérieurs"],
        price: "3,50€"
    },
    {
        id: 31,
        name: "Piscine Bernard Lafay",
        address: "79, rue de la Jonquière",
        district: "17e",
        lat: 48.894648,
        lng: 2.318817,
        phone: "01 42 26 39 36",
        link: "/lieux/piscine-bernard-lafay-2940",
        basins: "Bassin de 25m + bassin de 12,5m",
        features: ["Deux bassins", "Cours enfants", "Grand solarium"],
        price: "3,50€"
    },
    
    // 18e arrondissement
    {
        id: 32,
        name: "Piscine des Amiraux",
        address: "6, rue Hermann Lachapelle",
        district: "18e",
        lat: 48.894437,
        lng: 2.350684,
        phone: "01 46 06 46 47",
        link: "/lieux/piscine-des-amiraux-2944",
        basins: "Bassin de 33m",
        features: ["Architecture remarquable", "Monument historique", "Style Art Déco"],
        price: "3,50€"
    },
    {
        id: 33,
        name: "Piscine Hébert",
        address: "2, rue des Fillettes",
        district: "18e",
        lat: 48.893969,
        lng: 2.363212,
        phone: "01 55 26 84 90",
        link: "/lieux/piscine-hebert-2943",
        basins: "Bassin de 25m + bassin ludique",
        features: ["Bassin ludique", "Espace détente", "Aquagym"],
        price: "3,50€"
    },
    
    // 19e arrondissement
    {
        id: 34,
        name: "Piscine Georges Hermant",
        address: "8-10, rue David d Angers",
        district: "19e",
        lat: 48.882568,
        lng: 2.390105,
        phone: "01 42 39 34 90",
        link: "/lieux/piscine-georges-hermant-2948",
        basins: "Bassin olympique de 50m (8 couloirs)",
        features: ["Bassin olympique", "Toit ouvrant", "Solarium", "Ouverte jours fériés"],
        price: "3,50€"
    },
    {
        id: 35,
        name: "Piscine Edouard Pailleron",
        address: "32, rue Edouard Pailleron",
        district: "19e",
        lat: 48.880857,
        lng: 2.377682,
        phone: "01 40 40 27 70",
        link: "/lieux/piscine-edouard-pailleron-2945",
        basins: "Bassin de 33m",
        features: ["Art Déco", "Patinoire", "Ouvert jours fériés", "Monument historique"],
        price: "3,50€"
    },
    {
        id: 36,
        name: "Piscine Mathis",
        address: "15, rue Mathis",
        district: "19e",
        lat: 48.890739,
        lng: 2.375062,
        phone: "01 40 34 51 00",
        link: "/lieux/piscine-mathis-2946",
        basins: "Bassin de 25m + bassin de 12,5m",
        features: ["Deux bassins", "Aquagym"],
        price: "3,50€"
    },
    {
        id: 37,
        name: "Piscine Rouvet",
        address: "1, rue Rouvet",
        district: "19e",
        lat: 48.893083,
        lng: 2.385136,
        phone: "01 40 36 06 60",
        link: "/lieux/piscine-rouvet-2947",
        basins: "Bassin de 25m",
        features: ["Cours de natation", "2ème piscine de Paris (1889)"],
        price: "3,50€"
    },
    
    // 20e arrondissement
    {
        id: 38,
        name: "Piscine Alfred Nakache",
        address: "4-12 rue Dénoyez",
        district: "20e",
        lat: 48.871483,
        lng: 2.378677,
        phone: "01 58 53 57 80",
        link: "/lieux/piscine-alfred-nakache-4012",
        basins: "Bassin de 25m",
        features: ["Aquagym", "Cours adultes"],
        price: "3,50€"
    },
    {
        id: 39,
        name: "Piscine Georges-Vallerey",
        address: "148, avenue Gambetta",
        district: "20e",
        lat: 48.875378,
        lng: 2.406192,
        phone: "01 40 31 15 20",
        link: "/lieux/piscine-georges-vallerey-2949",
        basins: "Bassin olympique de 50m",
        features: ["Bassin olympique", "Toit ouvrant", "Site JO 2024", "Ouverte jours fériés"],
        price: "3,50€"
    },
    {
        id: 40,
        name: "Piscine Yvonne Godard",
        address: "7 rue Serpollet",
        district: "20e",
        lat: 48.860786,
        lng: 2.410607,
        phone: "01 58 53 58 10",
        link: "/lieux/piscine-yvonne-godard-19543",
        basins: "Bassin de 25m",
        features: ["Cours de natation", "Aquagym"],
        price: "3,50€"
    },
    {
        id: 41,
        name: "Piscine Thérèse et Jeanne Brulé",
        address: "1, place Edith Thomas",
        district: "14e",
        lat: 48.821666,
        lng: 2.325983,
        phone: "01 79 35 75 01 ",
        link: "/lieux/piscine-therese-et-jeanne-brule-19569",
        basins: "Bassin de 25m",
        features: ["Aquagym"],
        price: "3,50€"
    },
    {
        id: 42,
        name: "Piscine Solita Salgado",
        address: "133 rue Belliard",
        district: "18e",
        lat: 48.896235,
        lng: 2.334725,
        phone: "00 00 00 00 00",
        link: "/lieux/piscine-solita-salgado-20617",
        basins: "Bassin de 25m",
        features: ["Aquagym"],
        price: "3,50€"
    },
    {
        id: 43,
        name: "Piscine Bertrand Dauvin",
        address: "12, rue René Binet",
        district: "18e",
        lat: 48.899487,
        lng: 2.342054,
        phone: "01 44 92 73 32",
        link: "/lieux/piscine-bertrand-dauvin-2942",
        basins: "Bassin de 25m",
        features: ["Aquagym"],
        price: "3,50€"
    }
];

// Fonction pour obtenir l'URL complète
function getFullUrl(link) {
    return `https://www.paris.fr${link}`;
}