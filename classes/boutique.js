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
console.log("boutique");
