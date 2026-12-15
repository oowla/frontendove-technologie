# Nocturne

Nocturne je webová aplikácia na nákup a predaj alternatívneho oblečenia z druhej ruky. Je postavená na Vue 3. Všetky dáta sa ukladajú v prehliadači (localStorage), takže na spustenie netreba žiadny backend.

## Funkcie

- **Prehliadanie inzerátov:** úvodná stránka s novými vecami, vyhľadávanie podľa textu (názov, popis, značka) a filtrovanie podľa kategórie
- **Detail inzerátu:** galéria fotiek s režimom na celú obrazovku a priblížením, parametre veci a odkaz na profil predajcu
- **Účty:** registrácia, prihlásenie a odhlásenie. Stránky na predaj, úpravu, obľúbené a správy sú dostupné iba po prihlásení.
- **Predaj:** pridanie inzerátu s až 5 fotkami, ktoré sa pred uložením zmenšia. Vlastný inzerát sa dá upraviť alebo zmazať.
- **Nákup:** kúpou sa vec označí ako predaná a vytvorí sa objednávka
- **Hodnotenia:** po nákupe môže kupujúci ohodnotiť predajcu na jeho profile. Profil zobrazuje priemerné hodnotenie.
- **Obľúbené:** označenie vecí srdiečkom a ich prehľad na samostatnej stránke
- **Správy:** konverzácia s predajcom ku konkrétnemu inzerátu
- **Zmazanie účtu:** zmaže používateľa aj jeho aktívne inzeráty

## Technológie

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- [Pinia](https://pinia.vuejs.org/) na správu stavu
- [Vue Router](https://router.vuejs.org/) s hash históriou (funguje aj na GitHub Pages)
- [Vite](https://vite.dev/) na vývoj a build

## Štruktúra projektu

```
src/
├── components/   znovupoužiteľné komponenty (karta produktu, galéria, hodnotenie, hlášky…)
├── data/         počiatočné ukážkové dáta
├── router/       definícia trás a ochrana stránok pre prihlásených
├── stores/       Pinia stores
│   ├── auth.js     používatelia, prihlásenie, registrácia, zmazanie účtu
│   ├── items.js    inzeráty, vyhľadávanie, obľúbené, nákup
│   └── social.js   objednávky, hodnotenia, konverzácie
├── utils/
│   ├── storage.js  ukladanie a načítanie dát (load / save / remove)
│   └── image.js    zmenšenie obrázka pred uložením
└── views/        jednotlivé stránky aplikácie
```

Stores nepracujú s `localStorage` priamo, ale cez funkcie zo `storage.js`. Ak by sa dáta mali ukladať inde, napríklad na server, stačí zmeniť iba tento jeden súbor. Logika ako nákup alebo zmazanie účtu je v akciách stores, nie v komponentoch stránok.

## Spustenie

Potrebný je Node.js vo verzii `^22.18.0` alebo `>=24.12.0`.

```sh
npm install
npm run dev
```

Produkčný build:

```sh
npm run build
npm run preview
```

## Testovacie účty

| Používateľ      | E-mail              | Heslo         |
| --------------- | ------------------- | ------------- |
| raven_archive   | raven@nocturne.sk   | password123   |
| lilith_noir     | lilith@nocturne.sk  | password123   |

Dáta sa ukladajú do localStorage prehliadača. Na obnovenie pôvodných ukážkových dát stačí vymazať localStorage pre túto stránku.

## Nasadenie na GitHub Pages

Workflow `.github/workflows/deploy.yml` pri každom pushnutí do vetvy `main` zostaví aplikáciu a nasadí ju na GitHub Pages. V nastaveniach repozitára treba v časti **Settings → Pages → Source** zvoliť **GitHub Actions**.
