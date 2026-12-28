import milankovitchEn from '../../../assets/Cycles_Milankovitch_ENG.png'
import milankovitchFr from '../../../assets/Cycles_Milankovitch_FR.png'
import alterationEn from '../../../assets/Alteration_Silicates_ENG.png'
import alterationFr from '../../../assets/Alteration_Silicates_FRA.png'
import reboundEn from '../../../assets/Rebond_Isostasique_ENG.png'
import reboundFr from '../../../assets/Rebond_Isostasique_FR.png'

export type Cartoon = {
  id: string
  /** Title shown in English. */
  titleEn: string
  /** Title shown in French. */
  titleFr: string
  images: {
    en: string
    fr: string
  }
}

export const CARTOONS: Cartoon[] = [
  {
    id: 'milankovitch-cycles',
    titleEn: 'Milankovitch Cycles',
    titleFr: 'Cycles de Milankovitch',
    images: { en: milankovitchEn, fr: milankovitchFr },
  },
  {
    id: 'silicate-weathering',
    titleEn: 'Silicate Weathering',
    titleFr: 'Altération des silicates',
    images: { en: alterationEn, fr: alterationFr },
  },
  {
    id: 'isostatic-rebound',
    titleEn: 'Isostatic Rebound',
    titleFr: 'Rebond isostatique',
    images: { en: reboundEn, fr: reboundFr },
  },
]

export type CartoonLang = 'en' | 'fr'
