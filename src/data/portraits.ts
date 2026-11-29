import type { Portrait } from './types';
import { P } from './people';

const RIGHTS =
  'Gengivet med kreditering og kildelink. Offentlig tilgængelighed betyder ikke fri licens – kontrollér arkivets vilkår før enhver publicering.';

/** Kun identificerede historiske fotografier. Ingen genererede eller erstattende portrætter. */
export const portraits: Portrait[] = [
  {
    id: 'portrait-sigurd-1956',
    personId: P.sigurd,
    file: 'portraits/sigurd-bjeld-1956-B27852.avif',
    width: 1280,
    height: 1012,
    focus: '37% 28%',
    caption: 'Bibliotekar Sigurd Bjeld ved tegnebordet, 1956.',
    date: { precision: 'year', year: 1956 },
    photographer: 'Silkeborg Avis',
    archive: 'Silkeborg Arkiv',
    archiveRef: 'B27852',
    sourcePageUrl: 'https://arkiv.dk/vis/6720465',
    imageUrl: 'https://arkibasapi-apim.azure-api.net/filer/visning/ab4d7b7988d945ab8f87015c8cc565af',
    credit: 'Foto: Silkeborg Avis · Silkeborg Arkiv, B27852 (arkiv.dk)',
    identification: 'Kildesiden identificerer personen med fødselsdato 21. juni 1918.',
    caveat: 'Fotoet dokumenterer ikke en Viby-forbindelse.',
    rightsNote: RIGHTS,
  },
  {
    id: 'portrait-emil-selvportraet',
    personId: P.emil,
    file: 'portraits/hans-peter-emil-hansen-selvportraet.jpg',
    width: 522,
    height: 800,
    focus: '50% 25%',
    caption: 'Selvportræt, visitkortfotografi fra begyndelsen af 1890’erne.',
    date: { precision: 'about', year: 1890, decade: true, derivation: 'begyndelsen af 1890’erne' },
    photographer: 'Hans Peter Emil Hansen (selvportræt)',
    archive: 'Svendborg Byhistoriske Arkiv',
    sourcePageUrl: 'https://www.fotohistorie.com/hansen-emil-svendborg.html',
    imageUrl: 'https://www.fotohistorie.com/uploads/1/1/2/2/11226425/8528231_orig.jpg',
    credit: 'Selvportræt · Svendborg Byhistoriske Arkiv, gengivet på Fotohistorie.com',
    identification: 'Fotohistorie.com gengiver billedet som fotografens selvportræt.',
    rightsNote: RIGHTS,
  },
  {
    id: 'portrait-peter-1956',
    personId: P.peter1887,
    file: 'portraits/peter-margarth-ingwersen-1956-B5225.jpg',
    width: 480,
    height: 532,
    focus: '62% 30%',
    caption: 'Peter Margarth Ingwersen (f. 1887), fotograferet 1956.',
    date: { precision: 'year', year: 1956 },
    photographer: 'Kolding Folkeblad',
    archive: 'Kolding Stadsarkiv',
    archiveRef: 'B5225',
    sourcePageUrl: 'https://koldingwiki.dk/index.php?title=Peter_Ingwersen',
    imageUrl: 'https://koldingwiki.dk/images/thumb/b/b9/Peter_Ingwersen_-_B5225.jpg/480px-Peter_Ingwersen_-_B5225.jpg',
    credit: 'Foto: Kolding Folkeblad · Kolding Stadsarkiv, B5225, gengivet på KoldingWiki',
    identification: 'KoldingWiki-artiklen om proprietær Peter Ingwersen.',
    rightsNote: RIGHTS,
  },
];

export const portraitById = new Map(portraits.map((p) => [p.id, p]));
