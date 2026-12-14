# Multivers Explorer

Aplicacio web desenvolupada amb Nuxt 4 i Vue 3 per explorar personatges de Rick and Morty. Les dades s'obtenen de la [Rick and Morty API](https://rickandmortyapi.com/), una API REST publica que proporciona llistes i detalls dels personatges.

## Instal·lacio i execucio

Requisits: Node.js 22.22+ o 24.15+ i npm.

```bash
npm install
npm run dev
```

Obre `http://localhost:3000`. Per crear i provar la versio de produccio:

```bash
npm run build
npm run preview
```

## Estructura

- `app/app.vue`: punt d'entrada de l'aplicacio i carrega del layout i les pagines.
- `app/layouts/default.vue`: marc compartit amb menu i comptador de favorits.
- `app/pages/`: pagines Inici, cerca, favorits i detall dinamic.
- `app/components/`: targeta reutilitzable i barra de cerca.
- `app/services/communicationManager.js`: client HTTP central amb Axios.
- `app/composables/`: logica reactiva separada de les presentacions.
- `app/stores/favoritesStore.js`: estat global dels favorits gestionat amb Pinia.
- `app/assets/css/main.css`: estils globals i responsius.

## Responsabilitats

### CommunicationManager

`communicationManager.js` encapsula Axios i les peticions a l'API. Exposa els metodes `getCharacters()` i `getCharacter()`, així les pagines i composables no treballen directament amb URLs o configuracio HTTP.

### Composables

`useSearch.js` gestiona el text de cerca, l'estat de carrega, els errors i la paginacio. `useItem.js` consulta les dades d'un personatge i integra la cache i renderitzacio de Nuxt.

### Pinia

El store `favoritesStore` conserva els favorits en una sola font d'estat compartida per a totes les targetes i pagines. Tambe els emmagatzema a `localStorage` perquè persistin després de recarregar l'aplicacio.

## Us de `useAsyncData()`

`useAsyncData()` s'utilitza a la pagina Inici per carregar inicialment els personatges destacats i a `useItem.js` per obtenir les dades del detall del personatge. Això permet a Nuxt executar i serialitzar la carrega al servidor, evitar noves peticions innecessaries i proporcionar els estats `data`, `pending` i `error` abans de mostrar la pagina.
