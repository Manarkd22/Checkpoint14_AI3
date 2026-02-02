/**
 * Composant réutilisable Card - Carte de prix
 * @param {string} title - Titre du plan
 * @param {string} price - Prix affiché
 * @param {string[]} features - Liste des fonctionnalités incluses
 * @returns {HTMLElement} Élément DOM de la carte
 */
function Card(title, price, features) {

    // Crée un div pour la carte
    const card = document.createElement('div');
    card.className = 'price-card';

    // Crée le titre (h2)
    const titleEl = document.createElement('h2');
    titleEl.className = 'card-title';
    titleEl.textContent = title;

    // Crée le paragraphe du prix
    const priceEl = document.createElement('p');
    priceEl.className = 'card-price';
    priceEl.textContent = price;

    // Crée la liste des fonctionnalités
    const featuresList = document.createElement('ul');
    featuresList.className = 'card-features';

    // Vérifie que "features" est bien un tableau
    if (Array.isArray(features)) {
        // Parcourt chaque fonctionnalité
        features.forEach(feature => {
            // Crée un élément <li>
            const li = document.createElement('li');
            li.textContent = feature;

            // Ajoute le <li> dans la liste <ul>
            featuresList.appendChild(li);
        });
    }

    // Ajoute les éléments dans la carte
    card.appendChild(titleEl);
    card.appendChild(priceEl);
    card.appendChild(featuresList);

    // Retourne la carte complète
    return card;
}
