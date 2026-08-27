const form = document.querySelector('form');

form.addEventListener('submit', async function(event){
    event.preventDefault();
    const query = document.getElementById('ricerca').value;
    const contenitore = document.getElementById('risultati');
    contenitore.textContent = 'Caricamento...';
    const risultati = await cercaRicette(query);
    console.log(risultati);
    mostraRicette(risultati);
});

function mostraDettaglio(dettagli){

    const ricetta = dettagli[0];
    const contenitore = document.getElementById('dettaglio');
    contenitore.innerHTML = '';

    const titolo = document.createElement('h2');
    titolo.textContent = ricetta.strMeal;

    const immagine = document.createElement('img');
    immagine.src = ricetta.strMealThumb;

    const listaIngredienti = document.createElement('ul');

    for(let i = 1; i <= 20; i++){
        const ingrediente = ricetta[`strIngredient${i}`];
        const misura = ricetta[`strMeasure${i}`];

        if(ingrediente && ingrediente.trim() !== ''){
            const voce = document.createElement('li');
            voce.textContent = `${ingrediente} - ${misura}`;
            listaIngredienti.appendChild(voce);
        }
    }

    const istruzioni = document.createElement('p');
    istruzioni.textContent = ricetta.strInstructions;

    contenitore.appendChild(titolo);
    contenitore.appendChild(immagine);
    contenitore.appendChild(listaIngredienti);
    contenitore.appendChild(istruzioni);
    contenitore.style.display = 'block';
    contenitore.scrollIntoView({ behavior: 'smooth' });
    
}

const preferitiBottone = document.getElementById('mostra-preferiti');
preferitiBottone.addEventListener('click', mostraPreferiti);