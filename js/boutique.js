let panier = [];

const boutons = document.querySelectorAll('button');


// const prix

boutons.forEach(function(bouton){
    bouton.addEventListener('click', function(event){
        const produit = event.target.closest('.produit');
        const choix = event.target.closest('.choix-produit');
        const prix = produit.querySelector('.prix');
        const nom = produit.querySelector('h3');
        const grandeur = choix.querySelector('p');
        
        console.log(produit);
        console.log(prix.textContent);
        console.log(nom.textContent);
        console.log(choix);
        console.log(grandeur.textContent);

    });
});