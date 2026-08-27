function getPreferiti(){
    const dati = localStorage.getItem('preferiti');
    if(!dati){
        return [];
    }
    return JSON.parse(dati);
}

function aggiungiPreferito(ricetta) {
    const dati = getPreferiti();
    dati.push(ricetta);
    localStorage.setItem('preferiti', JSON.stringify(dati));
}

function isPreferito(id) {
    const dati = getPreferiti();
    return dati.some(function(ricetta){
        return ricetta.idMeal === id;
    });
}

function rimuoviPreferito(id) {
    const dati = getPreferiti();
    const nuoviDati = dati.filter(function(ricetta) {
        return ricetta.idMeal !== id;
    });
    localStorage.setItem('preferiti', JSON.stringify(nuoviDati));
}