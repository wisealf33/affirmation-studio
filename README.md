# Affirmation Studio

A private, source-grounded spoken practice inspired by the teachings of Florence Scovel Shinn.

## What this first version does

- Guides one person through 28 days in four levels: Foundation, Trust, Guidance, and Expression.
- Presents three newly written affirmations per day and tracks three spoken repetitions for each.
- Opens every new affirmation’s exact source foundations without changing their original wording.
- Distinguishes Shinn’s lifetime books from the posthumous compilation *The Power of the Spoken Word*.
- Provides a focused, self-led read-aloud practice mode.
- Includes a searchable, attribution-aware source library.
- Stores progress only in the current browser through `localStorage`.

Every newly written statement is labeled:

> New affirmation inspired by the teachings of Florence Scovel Shinn

It is never presented as Shinn’s original wording.

## Run it

```bash
npm install
npm run dev
```

Then open `http://127.0.0.1:5173/`.

## Published site

The public GitHub Pages site is deployed automatically from `main`:

`https://wisealf33.github.io/affirmation-studio/`

## Verify it

```bash
npm test
npm run build
```

## Current boundary

This version is deliberately personal and deterministic: the 28-day practice works without an account, database, or AI API. A later version can add a private situation-to-affirmation studio that retrieves from the approved library and uses the same attribution rules.
