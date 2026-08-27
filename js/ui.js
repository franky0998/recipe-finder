function creaCard(ricetta){
    const card = document.createElement('div');
    card.classList.add('card');

    const immagine = document.createElement('img');        
    immagine.src =ricetta.strMealThumb;

    const titolo = document.createElement('h3');
    titolo.textContent = ricetta.strMeal;

    const preferiti = document.createElement('button');
    if(isPreferito(ricetta.idMeal)){
        preferiti.textContent = "✓ Nei preferiti";
    }
    else {
        preferiti.textContent = '❤️ Aggiungi ai preferiti';
    }

    preferiti.addEventListener('click', function(event) {
        event.stopPropagation();
        
        if (isPreferito(ricetta.idMeal)) {
            rimuoviPreferito(ricetta.idMeal);
            preferiti.textContent = '❤️ Aggiungi ai preferiti';
        } else {
            aggiungiPreferito(ricetta);
            preferiti.textContent = '✓ Nei preferiti';
        }
    });

    card.addEventListener('click', async function(){
        const dettagli = await dettaglioRicetta(ricetta.idMeal);
        mostraDettaglio(dettagli);
    });
    card.appendChild(immagine);
    card.appendChild(titolo);
    card.appendChild(preferiti);

    return card;
}

function mostraPreferiti(){
    const contenitore = document.getElementById('lista-preferiti');
    const contenitoreRisultati = document.getElementById('risultati');
    contenitoreRisultati.style.display = 'none';
    document.getElementById('dettaglio').style.display = 'none';
    contenitore.style.display = 'grid';
    contenitore.textContent = '';

    const preferiti = getPreferiti();
    if(!preferiti.length){
        contenitore.textContent = 'Nessuna ricetta nei preferiti';
        return;
    }
    preferiti.forEach(function(ricetta){
        const card = creaCard(ricetta);
        contenitore.appendChild(card);
    })
}