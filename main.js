import { Boutique } from "./classes/boutique.js";
import { Jeu } from "./classes/jeu.js";
import { jeux } from "./data/jeux.js";
import {calculerReduction,verifierPrix } from "./fonctions/fonctions.js";

export const armoir = new Boutique();

jeux.forEach(jeu => {
  armoir.ajouterJeu(jeu);
});

function actualliserCompteur() {
    const compteur = document.querySelector("#compteur-jeux")
compteur.textContent=armoir.nombreJeu();
}

console.log(armoir);
function afficherJeu() {
    const listeJeu = document.getElementById("liste-jeux");
    listeJeu.innerHTML = "";
    armoir.jeux.forEach((jeux,index) => {
        listeJeu.innerHTML += `
 <div class="card">
    <h1>${jeux.nom}</h1>
    <p>prix : ${verifierPrix(calculerReduction(jeux.prix))} €</p>
    <p>catégorie : ${jeux.categorie}</p>
    <button class="btn-supprimer">supprimer ${index}</button>
 </div>
`;  

actualliserCompteur();  
    })

    const boutonSupprimer = document.querySelectorAll(".btn-supprimer");
    boutonSupprimer.forEach((bouton,index) => {
             bouton.addEventListener("click",() => {
                console.log(index);
                if (confirm("voulez-vous vraiment supprimer cet element ?")){
                    console.log("test");
                    
                    armoir.supprimerJeu(index);
                }else {
                    console.log("suppresion annulée");
                }

            afficherJeu();

        });
    });
}

// 

const formulaire = document.querySelector("#form-jeu");
    formulaire.addEventListener("submit",event =>{
        event.defaultPrevented();
            const nom = document.querySelector("#nom").value;
            const prix = document.querySelector("#prix").value;
            const categorie = document.querySelector("#categorie").value;

const nouveauJeu = new Jeu(nom,Number(prix),categorie);
armoir.ajouterJeu(nouveauJeu);
        // console.log(nom+"  "+categorie+" " + prix);
        afficherJeu();
        formulaire.reset();
    })
    
afficherJeu();
// ______________________ Partie 9
const jeuCher = document.querySelector('#btnJeuChers');
jeuCher.addEventListener('click',() =>{

            if (jeuCher.filter(jeu => verifierPrix(jeu.prix) === true)) {

            

    const listeJeu = document.getElementById("liste-jeux");
    listeJeu.innerHTML = "";
    armoir.jeux.forEach((jeux,index) => {
        
        listeJeu.innerHTML += `
 <div class="card">
    <h1>${jeux.nom}</h1>
    <p>prix : ${verifierPrix(calculerReduction(jeux.prix))} €</p>
    <p>catégorie : ${jeux.categorie}</p>
    <button class="btn-supprimer">supprimer ${index}</button>
 </div>
`;  

actualliserCompteur();  
    })
    }
})


    // const boutonSupprimer = document.querySelectorAll(".btn-supprimer");
    // boutonSupprimer.forEach((bouton,index) => {
    //          bouton.addEventListener("click",() => {
    //             console.log(index);
    //             if (confirm("voulez-vous vraiment supprimer cet element ?")){
    //                 console.log("test");
                    
    //                 armoir.supprimerJeu(index);
    //             }else {
    //                 console.log("suppresion annulée");
    //             }

    //         afficherJeu();

    //     });
    // });
