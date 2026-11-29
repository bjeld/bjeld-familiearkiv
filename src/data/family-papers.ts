import type { Citation } from './types';
import { P, cite } from './people';

/**
 * Familiens egne papirer. Transskriptionen er foreløbig og bygger på ét foto af
 * papirerne i plastlommer. [?] markerer usikre ord, […] ulæselige passager.
 * Fornavne på mulige nulevende personer gengives ikke i teksten.
 */

export interface PaperRegion {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface PaperItem {
  id: string;
  label: string;
  title: string;
  dateText: string;
  /** Hvor sikker aflæsningen er. */
  reading: 'god' | 'delvis' | 'brudstykker';
  /** Linjer i transskriptionen. */
  lines: string[];
  note?: string;
  /** Placering på fotoet i procent. */
  region: PaperRegion;
  citations: Citation[];
}

export interface PaperDocument {
  id: string;
  title: string;
  image: { file: string; width: number; height: number; alt: string };
  provenance: string;
  items: PaperItem[];
  meaning: string[];
  caveats: string[];
  treeUpdates: { text: string; personIds: string[] }[];
}

const src = (locator: string) => [cite('privat-breve-1969-70', locator)];

export const READING_LABEL: Record<PaperItem['reading'], string> = {
  god: 'Næsten sikker aflæsning',
  delvis: 'Delvis aflæst',
  brudstykker: 'Kun brudstykker',
};

export const familyPapers: PaperDocument = {
  id: 'breve-1969-70',
  title: 'Breve, seddel og kalenderblade 1969–70',
  image: {
    file: 'documents/familiepapirer-1969-1970.jpg',
    width: 1536,
    height: 2048,
    alt: 'Opslag i et album med plastlommer: til venstre en gulnet håndskrevet seddel foran et brev, til højre to kalenderblade fra maj 1970 foran et liniert brev.',
  },
  provenance: 'Fundet i familiens egne gemmer. Fotograferet i plastlommer; bagsider og konvolutter er ikke fotograferet.',
  items: [
    {
      id: 'seddel-jul-69',
      label: '1',
      title: 'Gulnet seddel: “En lille Historie fra mine Nætter paa Sygehuset”',
      dateText: 'Dateret “… 69” (måske Jul eller Jan.) · fortæller om november–december',
      reading: 'god',
      lines: [
        'En lille Historie fra mine Nætter paa Sygehuset. Novbr.–Decbr.',
        'Jeg kunne ligge vaagen om Natten og se ud af Vinduet. Og hver Nat i en Periode kom Stjernen fra Øst og gled forbi mit Vindue,',
        'og ligesom i min Tilstand gav mig den Føle, at det var mig den ville hilse paa. – Jeg fik saa den Tanke, at den før i Tiden ogsaa havde hilst paa andre, nemlig de 3 vise Mænd og givet dem Raad.',
        '– Hvilke Raad Julestjernen gav mig, ja, det bliver hos mig personligt. Men var ikke daarligt. –',
        'En underlig Historie, hva?',
      ],
      note: 'Skriveren var indlagt på sygehuset i november–december, enten 1968 eller 1969 – det afhænger af, hvordan dateringen læses. Ikke underskrevet på den synlige side.',
      region: { left: 5.7, top: 46.5, width: 29, height: 52 },
      citations: src('gulnet seddel, “… 69”'),
    },
    {
      id: 'brev-feb-69',
      label: '2',
      title: 'Brev bagved sedlen – om forholdsregler og salmer',
      dateText: 'Dateret “…/2-69” (februar 1969)',
      reading: 'brudstykker',
      lines: [
        '[…] hvor […] Brændeboden [?] […] Bordet […] Breve […]',
        '[…] i Skuffen [?] […]',
        '[…] Forholdsregler [?] […] det og […]',
        '[…] efter Døden [?] helst. […] de Salmer, som jeg gerne vil have sunget.',
        'Far [?]',
      ],
      note: 'Det meste er dækket af sedlen foran. Det ser ud til at være ønsker eller praktiske beskeder til efter skriverens død. Underskriften er svær at læse.',
      region: { left: 17, top: 36, width: 28, height: 12 },
      citations: src('brev dateret februar 1969'),
    },
    {
      id: 'kalender-maj-70',
      label: '3',
      title: 'Kalenderblade torsdag 21. og fredag 22. maj 1970',
      dateText: '21.–22. maj 1970 (trykt kalenderblok)',
      reading: 'god',
      lines: [
        'Torsdag 21.: Regnvejr. 10°+',
        'Johansens rejst paa Tur –',
        'Fernisseret Køkkengulv – en Begyndelse – færdig med det Fredag Aften.',
        'Fredag 22.: Regn – Blæsende Vejr 10°+, senere opklarende.',
        '59 – [fornavn udeladt] ✱',
        'Rosende Omtale af Sigurd i Biblioteksbladet.',
        'Han kommer og spiser sin Frokost, naar Vejret er til det [?]. Og jeg er meget glad for det. – Han er en god Søn, som jeg holder meget af.',
      ],
      note: '“✱” betyder sandsynligvis en fødselsdag (måske et barn født 1959). Fornavnet er udeladt her, fordi personen kan være nulevende; det er ikke indsat i stamtræet.',
      region: { left: 47.7, top: 41, width: 33.8, height: 37 },
      citations: src('kalenderblade 21.–22. maj 1970'),
    },
    {
      id: 'brev-far',
      label: '4',
      title: 'Liniert brev til højre – underskrevet “Far”',
      dateText: 'Udateret på den synlige del',
      reading: 'brudstykker',
      lines: [
        '[…] min Bekymring [?] paa hans [?] […] som Tid […]',
        '[…] og [?] […] det allerbedste. […] ikke […] vor […] Tale, men beholde [?] […]',
        '[…] dig det […] formaner [?] og lad ikke andre […]',
        '[…] Alt […] din [?] […] hænge ind deri.',
        'Far.',
      ],
      note: 'Kun højre kant er synlig; resten ligger under kalenderbladene. Teksten synes at være formanende eller velsignende ord fra en far til et barn.',
      region: { left: 80.5, top: 34, width: 12, height: 43 },
      citations: src('liniert brev underskrevet “Far”'),
    },
  ],
  meaning: [
    'Kalenderbladet er skrevet af en forælder til en Sigurd, der i maj 1970 får rosende omtale i Biblioteksbladet. Bibliotekaren Sigurd Bjeld var stadsbibliotekar i Fredericia (1963), hvor forældrene også boede – det passer med, at han kommer forbi til frokost.',
    'Hvis det er bibliotekarens forælder, levede mindst én af Hilmar (f. 1884) og Inger (f. 1890) endnu i maj 1970. Begge dødsdatoer er ellers ukendte.',
    'Brevene underskrevet “Far” peger på Hilmar, men det er ikke afgjort, om kalenderbladet og sedlen har samme skriver.',
    'At papirerne er bevaret i familiens egne gemmer, er et spor i spørgsmålet om Sigurd fra Viby og bibliotekaren – men ikke et bevis for, at de er samme person.',
  ],
  caveats: [
    'Aflæsningen bygger på ét foto gennem plastlommer. Flere passager er dækket af andre papirer.',
    'Ingen af teksterne nævner efternavne. Forbindelsen til Bjeld-familien er en tolkning.',
    'Håndskrifterne er ikke sammenlignet. “Far” kan være en anden end skriveren af kalenderbladet.',
    'Omtalen i Biblioteksbladet maj 1970 er ikke fundet og læst.',
  ],
  treeUpdates: [
    { text: 'Ny begivenhed hos Sigurd: rosende omtale i Biblioteksbladet 22. maj 1970 (sandsynlig – ikke bekræftet).', personIds: [P.sigurd] },
    { text: 'Ny begivenhed hos Hilmar og Inger: kalenderbladet fra maj 1970 (uafklaret, hvem af dem der skrev).', personIds: [P.hilmar, P.inger] },
    { text: 'Usikkerhedsnoter hos Hilmar og Inger om, at en af dem muligvis levede i 1970. Ingen dødsdatoer er ændret.', personIds: [P.hilmar, P.inger] },
    { text: 'Nyt åbent spørgsmål om, hvem der skrev papirerne, og et spor tilføjet ved spørgsmålet om Viby-Sigurd.', personIds: [P.sigurdViby] },
  ],
};
