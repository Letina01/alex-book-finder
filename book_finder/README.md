# Book Finder


A simple React + Tailwind app that lets you search books using the Open Library Search API.


## Features
- Search books by title
- View covers, authors and first published year
- Responsive grid layout
- Debounced search requests


## Run locally
1. `npm install`
2. `npm run dev`


If you are using a TypeScript-aware environment, this project includes a `tsconfig.json` and devDependencies to ensure Vite can handle `.tsx`/`.jsx` files.


## Build
`npm run build`


## Notes
- Uses Open Library: https://openlibrary.org/developers/api


## Troubleshooting
- If you get an error like `SyntaxError: /index.tsx: Unexpected token`, make sure:
- Your editor or environment isn't forcing an `index.tsx` entry at the project root. The Vite entry here is `/src/main.jsx`.
- If you do want to use TypeScript files, ensure `typescript` is installed and `tsconfig.json` is present (included in this project).
- Run `npm install` to ensure `@vitejs/plugin-react` is installed so Vite can transform JSX/TSX.