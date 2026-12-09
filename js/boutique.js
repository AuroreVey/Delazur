// PANIER D'ACHAT
let panier = [];

// SÉLECTION DES ÉLÉMENTS HTML
const boutons = document.querySelectorAll('button');
const nombreArticles = document.querySelector('#nombre-articles');
const ouvrirPanier = document.querySelector('#ouvrir-panier');
const fenetrePanier = document.querySelector('#fenetre-panier');
const fermerPanier = document.querySelector('#fermer-panier');
const contenuPanier = document.querySelector('#contenu-panier');
const nombreArticlesIcone = document.querySelector('#nombre-articles-icone');

// GÈRE L'OUVERTURE ET LA FERMETURE DE LA FENÊTRE DU PANIER.
ouvrirPanier.addEventListener('click', function(){
    fenetrePanier.style.display = 'block';
});

fermerPanier.addEventListener('click', function() {
    fenetrePanier.style.display = 'none';
})

// AFFICHAGE DU PANIER
// Affiche les articles ajoutés au panier. 
function afficherPanier() {
    contenuPanier.innerHTML = "";

    if (panier.length === 0) {
    contenuPanier.textContent = "Votre panier est vide.";
    return;
    }

    // Parcourt le tableau pour afficher chaque article.
    panier.forEach(function(article, index) {
        const element = document.createElement('div');

         // Affiche le nom, l'option, le prix et le bouton de suppression. 
        //  Voir en bas du fichier pour les explications sur cette section.
        element.innerHTML = `
        <p><strong>${article.nom.toLowerCase().replace(/\b\w/g, lettre => lettre.toUpperCase())}</strong></p>

        <div class="ligne-article">
            <p>${article.option}</p>
            <p>${article.prix}$</p>
            <button class="retirer-article">Retirer du panier</button>
        </div>
        
        ${index < panier.length - 1 ? '<hr>' : ''}
        `;

        const boutonRetirer = element.querySelector('.retirer-article');

        boutonRetirer.addEventListener('click', function() {
        // Retire l'article sélectionné du tableau panier à partir de son index.
        panier.splice(index, 1);

        afficherPanier();
        actualiserPanier();
        });

        contenuPanier.appendChild(element);
    });
}

// MET À JOUR LE NOMBRE D'ARTICLES AFFICHÉ DANS LA FENÊTRE DU PANIER ET SUR L'ICÔNE.
function actualiserPanier() {
    nombreArticles.textContent = panier.length;
    nombreArticlesIcone.textContent = panier.length;

    if (panier.length === 0) {
        nombreArticles.style.display = "none";
        nombreArticlesIcone.style.display = "none";
    } else {
        nombreArticles.style.display = "flex";
        nombreArticlesIcone.style.display = "flex";
    }
}

// GÈRE L'AJOUT DES PRODUITS AU PANIER EN RÉCUPÉRANT LEUR NOM, LEUR PRIX ET L'OPTION SÉLECTIONNÉE.
boutons.forEach(function(bouton){
    bouton.addEventListener('click', function(event){
        
        if (!event.target.closest('.produit')) {
        return;
        }

        const produit = event.target.closest('.produit');
        const nom = produit.querySelector('h4');
        
        
        let prix; 
        
        if (produit.classList.contains('chandail')) {
        prix = parseFloat(produit.querySelector('.prix').textContent.replace('$', ''));
        } else {
            const format = event.target.closest('.cd, .vinyle');
            prix = parseFloat(format.querySelector('.prix').textContent.replace('$', ''));
        }

        let option;

        if (produit.classList.contains('chandail')) {
            const choix = event.target.closest('.choix-produit');
            option = choix.querySelector('p').textContent;
        } else {
            const format = event.target.closest('.cd, .vinyle');
            option = format.querySelector('p').textContent;
        }

        const article = {
        nom: nom.textContent,
        option: option,
        prix: prix
        };

        panier.push(article);
        afficherPanier();
        actualiserPanier();

        // Retour visuel après l'ajout au panier
        bouton.textContent = "✓ AJOUTÉ";
        bouton.classList.add("ajoute");
        bouton.disabled = true; //Désactive temporairement le bouton

        // Rétablit l'apparence initiale après 1,5 seconde
        setTimeout(function() {
        bouton.textContent = "AJOUTER";
        bouton.classList.remove("ajoute");
        bouton.disabled = false;//Réactive le bouton
        }, 1500);
    });
});



/*EXPLICATIONS COMPLÉMENTAIRES – AFFICHAGE DU PANIER

1. FORMATAGE DU NOM
<p><strong>${article.nom.toLowerCase().replace(/\b\w/g, lettre => lettre.toUpperCase())}</strong></p>
Met le nom du produit en minuscules, puis met la première lettre de chaque mot en majuscule pour uniformiser son affichage.

2. STRUCTURE HTML DYNAMIQUE
La structure HTML est générée en JavaScript avec innerHTML, puisque le contenu du panier varie selon les articles ajoutés par l'utilisateur. 
Cela permet d'afficher automatiquement les informations propres à chaque article, sans devoir les inscrire individuellement dans le fichier HTML.

3. LIGNE DE SÉPARATION
${index < panier.length - 1 ? '<hr>' : ''}
Ajoute une ligne horizontale entre les articles pour les séparer visuellement, sauf après le dernier article. */
