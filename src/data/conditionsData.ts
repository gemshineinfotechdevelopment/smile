import type { BiText } from '../context/LanguageContext';

export type ConditionCategory =
  | 'spine'
  | 'joints'
  | 'nerve-head'
  | 'internal-stress';

export interface PainCondition {
  id: number;
  name: BiText;
  category: ConditionCategory;
  recommendedTherapies: string[]; // matches Therapy.id
}

export const CONDITION_CATEGORIES: Array<{
  id: ConditionCategory | 'all';
  label: BiText;
}> = [
  { id: 'all', label: { en: 'All 30 Conditions', ta: 'அனைத்து 30 வலிகள்' } },
  { id: 'spine', label: { en: 'Spine, Back & Neck', ta: 'முதுகு & கழுத்து' } },
  { id: 'joints', label: { en: 'Joints, Legs & Arms', ta: 'மூட்டு, கை & கால்' } },
  { id: 'nerve-head', label: { en: 'Nerve, Head & Sensory', ta: 'நரம்பு, தலை & உணர்வு' } },
  { id: 'internal-stress', label: { en: 'Internal & Stress Pain', ta: 'உள் உறுப்பு & மன அழுத்தம்' } },
];

export const PAIN_CONDITIONS: PainCondition[] = [
  { id: 1, name: { en: 'Foot Pain', ta: 'பாத வலி' }, category: 'joints', recommendedTherapies: ['foot-reflexology', 'acupuncture'] },
  { id: 2, name: { en: 'Ankle Pain', ta: 'கணுக்கால் வலி' }, category: 'joints', recommendedTherapies: ['foot-reflexology', 'chiropractic'] },
  { id: 3, name: { en: 'Calf Muscle Pain', ta: 'கெண்டை சதை வலி' }, category: 'joints', recommendedTherapies: ['raja-varma', 'cupping'] },
  { id: 4, name: { en: 'Knee Pain', ta: 'முட்டு வலி' }, category: 'joints', recommendedTherapies: ['chiropractic', 'acupuncture', 'foot-reflexology'] },
  { id: 5, name: { en: 'Knee Joint Swelling / Fluid', ta: 'முட்டில் நீர் வீக்கம்' }, category: 'joints', recommendedTherapies: ['acupuncture', 'cupping', 'sujok-six-ki'] },
  { id: 6, name: { en: 'Sciatic Nerve Pain (Sciatica)', ta: 'சயாட்டிக் நரம்பு வலி' }, category: 'nerve-head', recommendedTherapies: ['chiropractic', 'acupuncture', 'raja-varma'] },
  { id: 7, name: { en: 'Hip Pain', ta: 'இடுப்பு வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'raja-varma', 'cupping'] },
  { id: 8, name: { en: 'Iliosacral Joint Pain', ta: 'இலியம்சேக்ரம் எலும்பு இணைப்பு வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'acupuncture'] },
  { id: 9, name: { en: 'Tailbone (Coccyx) Pain', ta: 'வால் எலும்பு வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'sujok-six-ki'] },
  { id: 10, name: { en: 'Lumbar Spine Pain', ta: 'லம்பார் எலும்பு வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'cupping', 'acupuncture'] },
  { id: 11, name: { en: 'Thoracic Spine Pain', ta: 'தொராசிக் எலும்பு வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'cupping'] },
  { id: 12, name: { en: 'Cervical Spine Pain', ta: 'கழுத்து எலும்பு வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'scalp-acupuncture', 'raja-varma'] },
  { id: 13, name: { en: 'Shoulder Pain', ta: 'தோள்பட்டை வலி' }, category: 'joints', recommendedTherapies: ['chiropractic', 'cupping', 'acupuncture'] },
  { id: 14, name: { en: 'Elbow Pain', ta: 'முழங்கை வலி' }, category: 'joints', recommendedTherapies: ['acupuncture', 'sujok-six-ki'] },
  { id: 15, name: { en: 'Wrist Pain', ta: 'மணிக்கட்டு வலி' }, category: 'joints', recommendedTherapies: ['sujok-six-ki', 'acupuncture'] },
  { id: 16, name: { en: 'Finger & Toe Pain', ta: 'கை கால்கள் விரல்களில் வலி' }, category: 'joints', recommendedTherapies: ['sujok-six-ki', 'foot-reflexology'] },
  { id: 17, name: { en: 'Headache', ta: 'தலைவலி' }, category: 'nerve-head', recommendedTherapies: ['scalp-acupuncture', 'foot-reflexology', 'acupuncture'] },
  { id: 18, name: { en: 'Toothache', ta: 'பல் வலி' }, category: 'nerve-head', recommendedTherapies: ['acupuncture', 'sujok-six-ki'] },
  { id: 19, name: { en: 'Kidney Stone Pain', ta: 'சிறுநீரக கல் வலி' }, category: 'internal-stress', recommendedTherapies: ['acupuncture', 'foot-reflexology'] },
  { id: 20, name: { en: 'Back Pain', ta: 'முதுகு வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'raja-varma', 'cupping'] },
  { id: 21, name: { en: 'Hip-to-Leg Pain', ta: 'இடுப்பு-கால் வலி' }, category: 'spine', recommendedTherapies: ['chiropractic', 'acupuncture', 'raja-varma'] },
  { id: 22, name: { en: 'Cranial / Skull Pain', ta: 'மண்டை வலி' }, category: 'nerve-head', recommendedTherapies: ['scalp-acupuncture', 'acupuncture'] },
  { id: 23, name: { en: 'Muscle Pain', ta: 'தசை வலி' }, category: 'joints', recommendedTherapies: ['raja-varma', 'cupping', 'acupuncture'] },
  { id: 24, name: { en: 'Nerve Pain', ta: 'நரம்பு வலி' }, category: 'nerve-head', recommendedTherapies: ['scalp-acupuncture', 'chiropractic', 'raja-varma'] },
  { id: 25, name: { en: 'Stomach / Abdominal Pain', ta: 'வயிற்று வலி' }, category: 'internal-stress', recommendedTherapies: ['foot-reflexology', 'sujok-six-ki', 'acupuncture'] },
  { id: 26, name: { en: 'Menstrual Pain', ta: 'மாதவிடாய் வலி' }, category: 'internal-stress', recommendedTherapies: ['acupuncture', 'sujok-six-ki', 'foot-reflexology'] },
  { id: 27, name: { en: 'Neck Stiffness & Strain', ta: 'கழுத்து வலி (பழப்பு வலி)' }, category: 'spine', recommendedTherapies: ['chiropractic', 'raja-varma', 'cupping'] },
  { id: 28, name: { en: 'Ear Pain', ta: 'காது வலி' }, category: 'nerve-head', recommendedTherapies: ['scalp-acupuncture', 'acupuncture'] },
  { id: 29, name: { en: 'Eye Strain & Ache', ta: 'கண் சற்று வலி' }, category: 'nerve-head', recommendedTherapies: ['scalp-acupuncture', 'foot-reflexology'] },
  { id: 30, name: { en: 'Stress-Induced Pain', ta: 'மன அழுத்தத்தால் உண்டாகும் வலி' }, category: 'internal-stress', recommendedTherapies: ['raja-varma', 'foot-reflexology', 'acupuncture'] },
];
