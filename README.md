# 🧪 Mini Pokédex (Contracts-First Tauri App)

A small desktop Pokédex built to **dogfood `@ficazam31/contract-api`** against a real public API (PokeAPI).

This project is intentionally simple in features but strict in architecture:
contracts first, validated responses, clean state management, and zero fetch logic leaking into UI components.

---

## ✨ What this is

- A **Tauri desktop app** (not a web app)
- Uses **PokeAPI** as a real external data source
- Entire API layer goes through **typed contracts**
- State is managed with **Zustand**
- Data is validated and transformed with **Zod**

This is a *practice + reference implementation*, not a product.

---

## 🧠 Why this exists

This project exists to validate and demonstrate:

- Contracts-first API design
- Zod response validation + transformation
- Clean async orchestration with Zustand
- Separation of concerns:
  - **Store** = side effects + caching
  - **Components** = pure views
  - **Contracts** = single source of truth for API shape

No `fetch()` calls ever.  
No prop drilling.  
No untyped responses.

---

## 🧱 Architecture Overview

```
src/
├─ contracts/          # Zod schemas + API contracts
├─ lib/
│  ├─ store/           # Zustand store (async orchestration)
│  └─ api/             # Contract client setup (no raw fetch)
├─ components/         # Pure UI components
├─ core/
│  ├─ css/             # Shared styles
│  └─ utils/           # Small helpers (cap, etc)
└─ App.tsx             # App orchestration only
```

---

## 🔌 API Contracts

All API calls go through `@ficazam31/contract-api`.

Implemented endpoints:

- `GET /pokemon?limit&offset`
- `GET /pokemon/:nameOrId`
- `GET /pokemon-species/:nameOrId`

Responses are:
- validated with Zod
- transformed into UI-ready shapes
- cached in the store

---

## 🗃️ State Management

Zustand is used for:

- list pagination state
- selected Pokémon
- cached Pokémon details
- loading + error states (list vs details)

Async effects live **only** in the store.

---

## 🚀 Running the app

```bash
bun install
bun run tauri dev
```

---

## 🎯 Goals of this project

- Prove contracts-first APIs work with real-world data
- Provide a reference architecture for future desktop apps
- Serve as a dogfooding example for `@ficazam31/contract-api`

---

## 📌 Notes

- This app intentionally avoids advanced UI polish
- The focus is correctness, structure, and clarity
- Built as a learning + validation exercise

---

## 🧠 Author

Built by Felipe Icaza  
Senior React / Full-Stack Developer  
Toronto, ON
