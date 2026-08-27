async function cercaRicette(query){
    try{
        const url =`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
        const risposta = await fetch(url);
        const dati = await risposta.json();
        console.log(dati);
        return dati.meals;
    } catch (errore) {
        console.error('Errore nella chiamata: ',errore);
    }
}


async function cercaPerIngrediente(query){
    try{
        const url =`https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`;
        const risposta = await fetch(url);
        const dati = await risposta.json();
        console.log(dati);
        return dati.meals;
    } catch(errore){
        console.error('Errore nella chiamata: ', errore);
    }
}

async function dettaglioRicetta(id){
    try{
        const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
        const risposta = await fetch(url);
        const dati = await risposta.json();
        console.log(dati);
        return dati.meals;
    }catch(errore){
        console.error('Errore nella chiamata: ', errore);
    }
}

function mostraRicette(risultati){
    const contenitore = document.getElementById('risultati');
    const contenitorePreferiti = document.getElementById('lista-preferiti');
    contenitorePreferiti.style.display = 'none';
    document.getElementById('dettaglio').style.display = 'none';
    contenitore.style.display = 'grid';
    contenitore.innerHTML = '';

    if (!risultati){
        contenitore.textContent = 'Nessuna ricetta trovata';
        return;
    }
    risultati.forEach(function(ricetta){
        const card = creaCard(ricetta);
        contenitore.appendChild(card);
    });

}

