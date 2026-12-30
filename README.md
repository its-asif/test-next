# Simple Next.js Project

A minimal Next.js app using the App Router and JavaScript.

## Requirements

- Node.js 18.18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm start
```

## Project structure

```text
simple-nextjs-project/
├── app/
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
└── package.json
```

The counter page is a Client Component because it uses React state. The root layout is a Server Component by default.
