# 🍲 Ricettario — Recipe Finder

Applicazione web per cercare ricette tramite API esterna, con possibilità di salvare le ricette preferite in locale.

## Demo

![Ricettario screenshot](screenshot.png)

*(sostituisci con uno screenshot reale del progetto)*

## Funzionalità

- 🔍 Ricerca ricette per nome tramite [TheMealDB API](https://www.themealdb.com/api.php)
- 🖼️ Visualizzazione risultati in una griglia responsive
- 📖 Vista dettaglio con ingredienti, quantità e istruzioni
- ❤️ Salvataggio ricette preferite (toggle aggiungi/rimuovi) con persistenza in `localStorage`
- ⏳ Stato di caricamento durante le chiamate all'API
- ⚠️ Gestione degli stati vuoti (nessun risultato trovato, nessun preferito salvato)

## Stack tecnico

- **HTML5 / CSS3** — layout responsive con CSS Grid e Flexbox, custom properties per il design system
- **JavaScript (vanilla)** — nessun framework, per dimostrare padronanza del DOM e delle API native del browser
- **Fetch API** — chiamate asincrone (`async`/`await`) verso TheMealDB
- **localStorage** — persistenza lato client dei preferiti, senza bisogno di un backend

## Struttura del progetto

```
recipe-finder/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── api.js         # chiamate fetch verso TheMealDB
│   ├── ui.js           # creazione e rendering degli elementi DOM
│   ├── favorites.js    # logica di lettura/scrittura dei preferiti su localStorage
│   └── main.js         # entry point: event listener e orchestrazione
└── README.md
```

Il codice è organizzato per responsabilità: `api.js` si occupa solo di recupero dati, `ui.js` solo di rendering, `favorites.js` solo di persistenza. `main.js` collega i pezzi tra loro tramite gli event listener.

## Scelte di design

Il tema visivo richiama l'estetica di un ricettario da trattoria: palette calda ispirata a farina, paprika, basilico e curcuma, tipografia mista (serif per i titoli, sans-serif per il testo, monospace per gli ingredienti). Gli ingredienti nel dettaglio ricetta sono mostrati come etichette in stile "barattolo di spezie" invece di un semplice elenco puntato.

## Come avviarlo in locale

1. Clona la repository
2. Apri `index.html` nel browser (consigliato Chrome — vedi nota sotto)

Non è richiesta alcuna build o installazione di dipendenze: è un progetto interamente statico.

> **Nota**: durante lo sviluppo è emerso un problema di risoluzione DNS specifico di Safari verso il dominio di TheMealDB. Il progetto funziona correttamente su Chrome e sugli altri browser basati su Chromium.

## Possibili sviluppi futuri

- Filtro ricette per categoria o area geografica
- Stato di caricamento anche nella vista dettaglio
- Rimozione automatica della card dalla lista preferiti al click su "rimuovi"
