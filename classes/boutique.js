import { Jeu } from "../classes/jeu.js";

export class Boutique {
    constructor(){
        this.jeux = [];
    }
    ajouterJeu(jeu){
        return this.jeux.push(jeu);
    }
    supprimerJeu(index){
        return this.jeux.splice(index,1);
    }
    afficherJeux(){
        return this.jeux;
    }
    nombreJeu(){
        return this.jeux.length;
    }
}
export const armoir = new Boutique();

console.log(armoir);

