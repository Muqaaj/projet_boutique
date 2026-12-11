import { Boutique } from "./classes/boutique.js";
import { Jeu } from "./classes/jeu.js";
import { jeux } from "./data/jeux.js";
import { calculerReduction,verifierPrix } from "./fonctions/fonctions.js";

export const armoir = new Boutique();
jeux.forEach(jeu => {
  armoir.ajouterJeu(jeu);
});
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
    }  
)}

afficherJeu();