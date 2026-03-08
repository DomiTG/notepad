# 📒 Poznámkový blok

Webová aplikace pro správu poznámek postavená v **Reactu** (Vite).

---

## Architektura aplikace

Aplikace je single-page application (SPA) postavená na frameworku React s využitím nástroje Vite jako build systému. Stav poznámek je persistován v `localStorage` prohlížeče, takže poznámky přežijí obnovení stránky bez potřeby backendového serveru.

```
src/
├── main.jsx                  # Vstupní bod aplikace, mount React kořene
├── App.jsx                   # Hlavní komponenta – řídí celkový stav a modální okna
├── App.css                   # Globální styly komponent
├── index.css                 # Reset a CSS proměnné (design tokens)
├── hooks/
│   └── useNotes.js           # Custom hook – logika správy poznámek + localStorage
└── components/
    ├── NoteCard.jsx           # Karta jedné poznámky v mřížce
    ├── NoteModal.jsx          # Modální okno pro vytvoření / editaci poznámky
    ├── DeleteConfirmModal.jsx # Potvrzovací dialog pro smazání poznámky
    └── Toast.jsx              # Dočasné oznámení o úspěšné akci
```

---

## Přehled komponent

| Komponenta | Úkol |
|---|---|
| `App.jsx` | Orchestrace celé aplikace: zobrazení seznamu, search, otevírání modálů, zobrazení toastu |
| `useNotes.js` | Custom hook zapouzdřující CRUD operace s poznámkami a persistenci do `localStorage` |
| `NoteCard.jsx` | Zobrazuje jednu poznámku (název, obsah, datum, barevný pruh); akce (edit, delete) viditelné při hoveru |
| `NoteModal.jsx` | Formulář pro vytvoření nebo úpravu poznámky (název, obsah, výběr barvy); přijímá `note` prop – pokud je `null`, vytváří novou |
| `DeleteConfirmModal.jsx` | Potvrzovací dialog před smazáním; zabraňuje náhodné ztrátě dat |
| `Toast.jsx` | Dočasné vizuální potvrzení provedené akce (uložení, přidání, smazání) |

---

## Funkce aplikace

- ✅ **Vytváření poznámek** – tlačítko „Nová poznámka", modální formulář s názvem, obsahem a výběrem barvy
- ✅ **Editace poznámek** – tlačítko ✏️ na kartě otevře formulář předvyplněný stávajícím obsahem
- ✅ **Mazání poznámek** – tlačítko 🗑️ na kartě zobrazí potvrzovací dialog
- ✅ **Vyhledávání** – filtrování podle názvu i obsahu v reálném čase
- ✅ **Vizuální potvrzení** – toast notifikace po každé akci (přidání, uložení, smazání)
- ✅ **Persistentní úložiště** – poznámky se ukládají do `localStorage`
- ✅ **Barevné kategorie** – každá poznámka má přiřazenou barvu (8 možností)
- ✅ **Responzivní design** – funguje na desktopu i mobilních zařízeních

---

## Použité knihovny a nástroje

| Název | Verze | Účel |
|---|---|---|
| [React](https://react.dev/) | 19 | UI framework – komponenty, hooks, stav |
| [Vite](https://vitejs.dev/) | 7 | Build tool a dev server |
| [ESLint](https://eslint.org/) | 9 | Statická analýza kódu |
| `eslint-plugin-react-hooks` | 7 | Pravidla pro správné používání React hooks |
| `eslint-plugin-react-refresh` | 0.4 | Integrace fast-refresh pro Vite |

Žádné externí CSS frameworky nejsou použity – styly jsou psány v čistém CSS s CSS custom properties (proměnné).

---

## Instalace a spuštění

### Požadavky

- [Node.js](https://nodejs.org/) verze 18 nebo novější
- npm (součást Node.js)

### Kroky

```bash
# 1. Naklonujte repozitář
git clone https://github.com/DomiTG/notepad.git
cd notepad

# 2. Nainstalujte závislosti
npm install

# 3. Spusťte vývojový server
npm run dev
```

Aplikace bude dostupná na **http://localhost:5173**.

### Produkční build

```bash
# Sestavení optimalizované verze do složky dist/
npm run build

# Spuštění preview serveru pro produkční build
npm run preview
```

### Lint

```bash
npm run lint
```
