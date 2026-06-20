# Médiateur IA — Analyseur de conflits

Application web qui analyse **objectivement** un conflit entre deux personnes à
l'aide de l'IA Claude (API Anthropic). Chaque partie raconte sa version des
faits, et l'IA joue le rôle d'un médiateur neutre : elle évalue la cohérence
logique, la responsabilité, les biais cognitifs et l'équité de chacun, puis rend
un verdict argumenté accompagné de conseils concrets.

> ⚠️ Outil d'aide à la réflexion, pas un jugement définitif. Les verdicts sont
> générés par un modèle de langage et doivent être pris avec recul.

## Fonctionnement

Le parcours se déroule en étapes successives :

1. **Intro** — saisie des noms des deux personnes (A et B).
2. **Déclarations** — chacune décrit le conflit de son point de vue.
3. **Questions** — réponses de clarification (optionnel, peut être passé).
4. **Analyse** — envoi à l'API Anthropic.
5. **Résultats** — affichage du verdict.

L'IA renvoie une analyse structurée (JSON) comprenant, pour chaque personne :

- les **affirmations**, suppositions implicites, ton émotionnel, incohérences et
  biais cognitifs ;
- des **scores de 0 à 10** sur 5 critères (objectivité, cohérence, maîtrise
  émotionnelle, responsabilité, équité) ;
- **3 forces et 3 faiblesses** ;
- un **verdict tranché** avec explication ;
- **2 conseils concrets**.

## Stack technique

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/) (dev server & build)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [API Anthropic](https://docs.anthropic.com/) (modèle Claude Sonnet)

## Démarrage

### Prérequis

- Node.js 20+
- Une clé API Anthropic ([console.anthropic.com](https://console.anthropic.com/))

### Installation

```bash
npm install
```

### Configuration

Copiez le fichier d'exemple et renseignez votre clé API :

```bash
cp .env.example .env
```

```env
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

### Lancer en développement

```bash
npm run dev
```

L'application est disponible sur `http://localhost:5173`.

## Scripts

| Script            | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Serveur de développement avec HMR            |
| `npm run build`   | Vérification TypeScript + build de production |
| `npm run preview` | Prévisualise le build de production           |
| `npm run lint`    | Analyse ESLint                               |

## Structure

```
src/
├── components/      # Composants d'interface (une étape ou un bloc de résultat par fichier)
├── hooks/
│   └── useAnalysis.ts   # Orchestration de l'appel et des états (loading/error/result)
├── lib/
│   ├── api.ts       # Appel à l'API Anthropic + parsing/validation de la réponse
│   ├── prompt.ts    # Prompt système et construction du message utilisateur
│   └── types.ts     # Types TypeScript du domaine
├── App.tsx          # Machine à états du parcours (intro → résultats)
└── main.tsx         # Point d'entrée
```

## ⚠️ Sécurité — clé API côté navigateur

En l'état, l'appel à l'API Anthropic est effectué **directement depuis le
navigateur** (en-tête `anthropic-dangerous-direct-browser-access`). La clé API
est donc incluse dans le bundle et **exposée à tout utilisateur** de
l'application.

C'est acceptable pour un prototype ou un usage local, mais **à proscrire en
production**. Avant tout déploiement public, il faut router les appels via un
backend (proxy serverless ou serveur dédié) qui conserve la clé côté serveur.
