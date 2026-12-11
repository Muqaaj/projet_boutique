import { Jeu } from "../classes/jeu.js";
import { armoir, } from "../classes/boutique.js";

export const eldenring = new Jeu("Eldenring",40,"action");
armoir.ajouterJeu(eldenring);
export const gta = new Jeu("GTA 5",30,"survie");
armoir.ajouterJeu(gta);
export const fifa = new Jeu("FIFA 13",60,"sport");
armoir.ajouterJeu(fifa);
export const adibou = new Jeu("Adibou",10,"rpg");
armoir.ajouterJeu(adibou);


