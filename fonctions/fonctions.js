export function calculerReduction(prix) {
    return prix>60 ? prix*0.90 : prix; 
}
export function verifierPrix(prix){
    return prix>70 ? "jeux cher " + prix : "prix correct " + prix ;
}

