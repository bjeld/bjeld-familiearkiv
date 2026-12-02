import type { EvidenceStatus } from '../data/types';

export interface StatusMeta {
  label: string;
  short: string;
  /** To-bogstavs kode, så status ikke kun aflæses på farve. */
  code: string;
  description: string;
  /** Linjestil i træet. */
  line: 'solid' | 'dashed' | 'dotted';
}

export const STATUS: Record<EvidenceStatus, StatusMeta> = {
  kirkebog: { label: 'Original kirkebog kontrolleret i undersøgelsen', short: 'Kirkebog', code: 'KB', line: 'solid', description: 'Den originale kirkebogsindførsel er gennemgået i den tidligere undersøgelse.' },
  kommunalt: { label: 'Kommunalt register', short: 'Kommunalt register', code: 'KR', line: 'solid', description: 'Indbyggerregister, mandtal eller anden kommunal registrering.' },
  folketaelling: { label: 'Original folketælling kontrolleret', short: 'Folketælling', code: 'FT', line: 'solid', description: 'Den originale folketællingsliste er læst. Datoer og fødesteder i folketællinger er selvangivne og vejer lavere end en samtidig kirkebog.' },
  fagbiografi: { label: 'Samtidig fagbiografi eller årbog', short: 'Fagbiografi/årbog', code: 'FB', line: 'solid', description: 'Stands- og fagbiografier, håndbøger, årbøger og skolemeddelelser fra samtiden.' },
  vejviser: { label: 'Samtidig vejviser, adresse- eller telefonbog', short: 'Vejviser', code: 'VV', line: 'solid', description: 'En registrering i en bogårgang – ikke nødvendigvis en eksakt indflytningsdato.' },
  trykt: { label: 'Trykt slægtshistorie', short: 'Trykt slægtshistorie', code: 'TS', line: 'dashed', description: 'Oplysningen bygger på en trykt stamtavle eller slægtsbog og er ikke kirkebogsverificeret.' },
  arkivkatalog: { label: 'Arkivkatalog eller lokalhistorisk registrering', short: 'Arkiv/lokalhistorie', code: 'AK', line: 'dashed', description: 'Registrering i arkiv.dk, KoldingWiki o.l.' },
  sandsynlig: { label: 'Sandsynligt, men ikke bekræftet', short: 'Sandsynligt', code: 'S?', line: 'dotted', description: 'Godt spor, men en afgørende oplysning mangler.' },
  uafklaret: { label: 'Uafklaret', short: 'Uafklaret', code: '??', line: 'dotted', description: 'Ikke fastslået. Må ikke behandles som kendsgerning.' },
  afvist: { label: 'Afvist navneforveksling', short: 'Afvist', code: '≠', line: 'dotted', description: 'En navnefælle eller fejlaflæsning, der er påvist ikke at høre til familien.' },
};

export const STATUS_ORDER: EvidenceStatus[] = ['kirkebog', 'kommunalt', 'folketaelling', 'fagbiografi', 'vejviser', 'trykt', 'arkivkatalog', 'sandsynlig', 'uafklaret', 'afvist'];
