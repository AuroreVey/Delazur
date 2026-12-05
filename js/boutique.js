let panier = [];

const boutons = document.querySelectorAll('button');
const nombreArticles = document.querySelector('#nombre-articles');
const ouvrirPanier = document.querySelector('#ouvrir-panier');
const fenetrePanier = document.querySelector('#fenetre-panier');
const fermerPanier = document.querySelector('#fermer-panier');
const contenuPanier = document.querySelector('#contenu-panier');
const nombreArticlesIcone = document.querySelector('#nombre-articles-icone');

ouvrirPanier.addEventListener('click', function(){
    fenetrePanier.style.display = 'block';
});

fermerPanier.addEventListener('click', function() {
    fenetrePanier.style.display = 'none';
})

function afficherPanier() {
    contenuPanier.innerHTML = "";

    if (panier.length === 0) {
    contenuPanier.textContent = "Votre panier est vide.";
    return;
    }

    panier.forEach(function(article, index) {
        const element = document.createElement('div');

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
        panier.splice(index, 1);

        afficherPanier();

        actualiserPanier();
        });

        contenuPanier.appendChild(element);
    });
}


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

boutons.forEach(function(bouton){
    bouton.addEventListener('click', function(event){
        
        if (!event.target.closest('.produit')) {
        return;
        }

        const produit = event.target.closest('.produit');
        const nom = produit.querySelector('h3');
        
        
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

        console.log(panier);

        });
});