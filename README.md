# Must Construction

Site public, demande de devis, back-office et espace client de suivi de chantier.
Next.js 15 · Tailwind 4 · Prisma / Neon · Cloudflare R2 · Resend · Vercel.

## Démarrer

1. `npm install`
2. Copier `.env.example` vers `.env` et remplir (la page d'attente fonctionne sans base de données).
3. `npm run db:push` une fois les URL Neon renseignées.
4. `npm run dev`, puis http://localhost:3000

Vérifications : `npm run typecheck`, `npm run lint`, `npm run build`.

## Logo

`brand/logo-geometry.json` est la source unique (redessinée d'après `brand/logo-original.jpeg`).
`npm run brand:export` régénère tout le reste ; ne pas modifier les exports à la main.

| Dossier | Usage |
| --- | --- |
| `brand/svg` | Vectoriel : impression, enseigne, web |
| `brand/png` | Fond transparent, 2000 px |
| `brand/social` | Photo de profil (WhatsApp, Instagram...) et version carrée |
| `public` | Favicon, icônes d'application, image de partage |

Versions : `stacked` (vertical), `horizontal` (en-tête), `mark` (symbole seul). Couleurs : or `#b49057`, encre `#1f1c18`, blanc.
Dans le code : `<Logo variant="horizontal" className="h-10 w-auto text-gold" />`.

## Langues

Français au lancement. Ajouter `en` ou `ar` dans `src/i18n/routing.ts` avec son fichier `messages/<code>.json` ; l'arabe passe en droite à gauche.
