# Bjeld-familiens arkiv

Interaktiv præsentation af den undersøgte kandidatgren omkring bibliotekaren Sigurd Bjeld (1918–1997) og Vibeke Ingwersen.

**Se siden:** https://bjeld.github.io/bjeld-familiearkiv/

Siden udgives automatisk via GitHub Pages ved hvert push til `main`.

**Forbehold:** Bibliotekaren og Sigurd Bjeld fra Viby ved Aarhus er ikke forbundet sikkert. De vises som to adskilte identiteter.

## Sektioner

Navigationen bruger hash-adresser (`#/visning/person-id`), så man kan linke direkte til en visning og en person.

- **Overblik** (`#/overblik`) – zoombart stamtræ over hele kandidatgrenen med søgning og markering.
- **Familie** (`#/familie`) – én person ad gangen med forældre, partnere og børn. Det er standardvisningen på mobil.
- **Tidslinje** (`#/tidslinje`) – begivenheder i kronologisk rækkefølge, hver med sin dokumentationsstatus.
- **Navnet Bjeld** (`#/navnet`) – vejen fra Hansen til Bjeld med navnebeviserne fra 1905–1907, hvem der bar navnet, den historiske baggrund og åbne spørgsmål. Familiens egne oplysninger holdes adskilt fra den generelle baggrund.
- **Forskning og kilder** (`#/forskning`):
  - *Familiens egne papirer* – foto af breve, en seddel og kalenderblade fra 1969–70 med klikbare felter og en foreløbig transskription. Fornavne på mulige nulevende personer er udeladt.
  - *Åbne spørgsmål*, *Afviste navneforvekslinger* (fx Juhl/Birch) og *Rettelser* til tidligere data.
  - *Uafklaret Sigurd-registerspor* – lægdsrulleposten fra 1939. Den vises adskilt og er ikke knyttet til nogen person.
  - *Arkivspor og negative fund*, *Signaturforklaring* og *Alle kilder*.

Klik på en person i en hvilken som helst visning for at åbne personpanelet med fakta, kilder og usikkerheder.

## Sidegrene

Sidegrene kan skjules med knappen "Sidegrene" i overblikket.

- **Hilmars søskende** – Emil og Petrines børn ud over Hilmar. Der er mindst otte originalbelagte børn, og listen er ikke erklæret komplet.
- **Prebens sidegren** – fotograf Preben Jens Andreas Hansen (f. 1868), Emils bror. Begge brødres fødselsindførsler nævner de samme forældre: snedker Jens Peter Hansen og Andrine Hansine Knudsen. Preben blev gift i 1893 med Cecilie Emilie Elisabeth Clausen. Deres fire børn er født i Nyborg og kontrolleret i de originale kirkebøger: Ebba (1894, død som spæd), Ejnar (1896), Holger (1898) og Ester (1902). Ejnar blev gift i 1922 med Marie Frederikke Pedersen, og Holger blev gift i 1923 i Randers med Honoria Johanne Vedele Møller. Senere og muligvis nulevende generationer er bevidst ikke medtaget, og ingen i grenen har fået navnet Bjeld.
- **Ingers søskende** – Mariane Magdalene Inger Juhl (f. 1887) og Jørgen Christian Juhl (1895–1958). Begge er kontrolleret i Kolding Sankt Nikolajs originale fødselsindførsler og står sammen med Inger i forældrenes husstand i folketællingen 1901. Jørgen døde som gartner og sognefoged i Ry. Hans hustru Elvira står som efterlevende i dødsindførslen, men hendes pigenavn er usikkert. Ejner Juhl Larsen, som et lokalarkiv kalder Jørgens bror, er ikke indsat. Grenen giver ingen dokumenteret forbindelse til Viby.
- **Ingwersen-søskende** – Peter Margarth Ingwersens søskende efter trykt slægtshistorie. De er endnu ikke udfoldet.
- **Agnetes sidegren** – Agnete Marie Hansen, Emil og Prebens søster. Hun blev født 16. november 1856 i Svendborg og døbt 13. januar 1857. Fødselsindførslen i Vor Frue Sogn nævner de samme forældre som brødrenes: snedker Jens Peter Hansen og Andrine Hansine Knudsen. I folketællingerne står hun i forældrenes husstand: i 1860 i Bagergade 441, i 1870 i Grubbemøllestræde sammen med Emil og Preben, og i 1880 som 23-årig ugift syerske. Tællingerne er kun læst som afskrifter og vises derfor som sandsynlige. Hun er ikke fundet blandt pigerne, der blev konfirmeret i Vor Frue 1871–1873. Agnete er meget sandsynligt den Marie Agnete Nielsen Koppel, født Hansen i Svendborg, der i 1890, 1893 og 1903 står som gift med cigarmager Peter Nielsen Koppel og mor til fire børn. 1903-registeret angiver dog fødselsdagen 17. november, og vielsen er ikke fundet. Derfor er hverken ægtefælle eller børn oprettet, og hun har ikke fået navnet Bjeld.
- **Rikard og Karen Bjeld** – telegrafassistent Rikard Hansen Bjeld (1890–1949) og tandtekniker Karen Bjeld, der delte adresse og telefon i København og Holte fra 1929. Niels Friis’ dødsfaldsfortegnelse for 1949 nævner Karen direkte som hans hustru, men vielsen og hendes pigenavn er ikke fundet. Karen kan følges som tandtekniker til 1978, sidst på Høje Skodsborgvej 18 i Skodsborg. Leonid og Oleg Bernatovicz, som er knyttet til husstanden, er kun et forskningsspor.
- **Juhl- og Ingwersen-anerne** – Ingers farfar Jens Clausen Juhl (f. 1821) og farmor Inger Magdalene Benjaminsdatter er originalbelagt via Christians fødselsindførsel 1862, og Jens' mor Gunder Christensdatter via hans fødsel 1821. Den udlagte far Claus Juhl og private, ubekræftede forældre til Inger Magdalene er ikke oprettet. På Ingwersen-siden bygger Peter Margarth Ingwersen den ældres forældre og Alvilda Marcussens forældre på Dansk Biografisk Leksikon.

## Start

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # dataintegritet, datoer, layout
npm run build    # typekontrol + produktionsbuild i dist/
```

## Struktur

- `src/data/` – genealogiske data, adskilt fra visningen:
  - `people.ts`, `relationships.ts` (familieenheder, forælder–barn, identitetshypotese), `events.ts`, `sources.ts`, `portraits.ts`
  - `research-notes.ts` (åbne spørgsmål, rettelser, spor og registerspor), `name-history.ts` (navnet Bjeld), `family-papers.ts` (transskription af familiens papirer)
  - `data.test.ts` – tjekker blandt andet kildehenvisninger, datoer og at de to Sigurd'er holdes adskilt
- `src/lib/` – forespørgsler (`graph.ts`), layout af overblikket (`layout.ts`), datoformat, statusser og tastaturnavigation
- `src/components/` – `FamilyTree` (zoombart overblik), `FamilyView`, `PersonPanel`, `Timeline`, `NameHistory`, `Research` (inkl. `FamilyPapers`)
- `public/portraits/` – de tre identificerede fotografier (kreditering i `portraits.ts`)
- `public/documents/` – foto af familiens egne papirer

## Principper

- Hvert udsagn har sin egen dokumentationsstatus og kildehenvisning. Datoer opfindes ikke. Folketællinger har deres egen status; en samtidig kirkebog vægtes højere end en selvangivet dato i en folketælling.
- Nulevende personer oprettes ikke ud fra antagelser, og der vises ingen følsomme oplysninger om dem.
- Kun identificerede historiske fotografier. Ingen AI-genererede portrætter.

Alle data ligger lokalt. Kun kildelinks åbner eksterne sider.
Fotografierne er gengivet med kreditering. Kontrollér arkivernes vilkår før enhver publicering.
