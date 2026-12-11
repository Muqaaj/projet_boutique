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

    
}

afficherJeu();