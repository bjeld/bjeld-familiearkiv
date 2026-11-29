# Bjeld-familiens arkiv

Interaktiv præsentation af den undersøgte kandidatgren omkring bibliotekaren Sigurd Bjeld (1918–1997) og Vibeke Ingwersen.

**Se siden:** https://bjeld.github.io/bjeld-familiearkiv/

Siden udgives automatisk via GitHub Pages ved hvert push til `main`.

**Forbehold:** Bibliotekaren og Sigurd Bjeld fra Viby ved Aarhus er ikke forbundet sikkert. De vises som to adskilte identiteter.

## Start

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # dataintegritet, datoer, layout
npm run build    # typekontrol + produktionsbuild i dist/
```

## Struktur

- `src/data/` – genealogiske data, adskilt fra visningen: `people.ts`, `relationships.ts` (familieenheder, forælder–barn, identitetshypotese), `events.ts`, `sources.ts`, `portraits.ts`, `research-notes.ts`
- `src/lib/` – forespørgsler (`graph.ts`), layout af overblikket (`layout.ts`), datoformat og statusser
- `src/components/` – `FamilyTree` (zoombart overblik), `FamilyView`, `PersonPanel`, `Timeline`, `Research`
- `public/portraits/` – de tre identificerede fotografier (kreditering i `portraits.ts`)

Alle data ligger lokalt. Kun kildelinks åbner eksterne sider.
Fotografierne er gengivet med kreditering. Kontrollér arkivernes vilkår før enhver publicering.
