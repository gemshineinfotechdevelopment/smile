import type { BiText } from '../context/LanguageContext';

export interface WellnessProgram {
  id: string;
  title: BiText;
  subtitle: BiText;
  focusAreas: BiText[];
  includedTherapies: string[];
  recommendedFor: BiText;
  priorBookingNote?: BiText;
}

export const WELLNESS_PROGRAMS: WellnessProgram[] = [
  {
    id: 'spine-posture',
    title: {
      en: 'Spine, Posture & Sciatica Care',
      ta: 'முதுகுத்தண்டு & நரம்பு சீரமைப்பு திட்டம்',
    },
    subtitle: {
      en: 'Structural alignment + deep muscle release',
      ta: 'எலும்பு சீரமைப்பு + தசை தளர்வு சிகிச்சை',
    },
    focusAreas: [
      { en: 'Lumbar, thoracic & cervical spine pain', ta: 'லம்பார், தொராசிக் மற்றும் கழுத்து எலும்பு வலி' },
      { en: 'Sciatic nerve compression & hip-leg pain', ta: 'சயாட்டிக் நரம்பு மற்றும் இடுப்பு-கால் வலி' },
      { en: 'Desk-work posture & frozen shoulder', ta: 'தோள்பட்டை இறுக்கம் மற்றும் உடல் நிலை திருத்தம்' },
    ],
    includedTherapies: ['chiropractic', 'cupping', 'acupuncture'],
    recommendedFor: {
      en: 'Working professionals, drivers, homemakers, and anyone with recurring back or neck pain.',
      ta: 'அலுவலகப் பணியாளர்கள், ஓட்டுநர்கள் மற்றும் தொடர்ந்து முதுகு, கழுத்து வலியால் சிரமப்படுபவர்கள்.',
    },
  },
  {
    id: 'neuro-recovery',
    title: {
      en: 'Neurological & Sensory Recovery',
      ta: 'நரம்பியல் & உணர்வு உறுப்பு மீட்பு திட்டம்',
    },
    subtitle: {
      en: 'Targeted Scalp Acupuncture & nerve stimulation',
      ta: 'ஸ்கால்ப் அக்குபஞ்சர் மற்றும் நரம்பு தூண்டல் சிகிச்சை',
    },
    focusAreas: [
      { en: 'Stroke after-effects & limb mobility support', ta: 'பக்கவாத பாதிப்புகள் மற்றும் கை-கால் இயக்க மேம்பாடு' },
      { en: 'Facial nerve issues, migraine & vertigo/balance', ta: 'முக நரம்பு பாதிப்பு, ஒற்றைத்தலைவலி & உடல் சமநிலை' },
      { en: 'Speech, eye, ear & sensory nerve support', ta: 'பேச்சு, கண், காது மற்றும் உணர்வுத் திறன் மேம்பாடு' },
    ],
    includedTherapies: ['scalp-acupuncture', 'acupuncture', 'raja-varma'],
    recommendedFor: {
      en: 'Individuals seeking natural neurological support, migraine relief, or post-stroke rehabilitation.',
      ta: 'நரம்பியல் பிரச்சனைகள், பக்கவாத பின் விளைவுகள் மற்றும் தீவிர தலைவலியிலிருந்து மீள விரும்புவோர்.',
    },
  },
  {
    id: 'royal-rejuvenation',
    title: {
      en: 'Raja Varma Royal Rejuvenation',
      ta: 'ராஜ வர்ம முழு உடல் புத்துணர்ச்சி திட்டம்',
    },
    subtitle: {
      en: 'Ancient royal full-body nerve & immunity care',
      ta: 'மன்னர்கள் பயன்படுத்திய முழு உடல் வர்ம மருத்துவம்',
    },
    focusAreas: [
      { en: 'Total body fatigue, muscle heaviness & nerve weakness', ta: 'உடல் சோர்வு, தசை இறுக்கம் மற்றும் நரம்பு தளர்ச்சி நீக்கம்' },
      { en: 'Deep restorative sleep & mental peace', ta: 'தூக்கமின்மை நீக்கி ஆழ்ந்த தூக்கம் & மன அமைதி' },
      { en: 'Natural immunity & blood circulation boost', ta: 'இரத்த ஓட்டம் சீராக்கம் மற்றும் நோய் எதிர்ப்பு சக்தி உயர்வு' },
    ],
    includedTherapies: ['raja-varma', 'foot-reflexology'],
    recommendedFor: {
      en: 'Anyone experiencing burnout, insomnia, anxiety, or general body ache.',
      ta: 'மன அழுத்தம், தூக்கமின்மை, உடல் சோர்வு மற்றும் முழு உடல் புத்துணர்ச்சி தேவைப்படுபவர்கள்.',
    },
    priorBookingNote: {
      en: 'Prior Appointment Required',
      ta: 'முன்பதிவு அவசியம்',
    },
  },
  {
    id: 'senior-diabetic-care',
    title: {
      en: 'Senior, Diabetic & Maternity Comfort Care',
      ta: 'மூத்தவர், நீரிழிவு & கர்ப்பிணி நலத் திட்டம்',
    },
    subtitle: {
      en: 'Gentle Foot Reflexology & natural circulation support',
      ta: 'மென்மையான பாத அழுத்த சிகிச்சை & இரத்த ஓட்ட மேம்பாடு',
    },
    focusAreas: [
      { en: 'Knee pain, foot numbness & ankle stiffness', ta: 'முழங்கால் வலி, பாத வலி மற்றும் கணுக்கால் இறுக்கம்' },
      { en: 'Diabetic fatigue, energy & internal organ balance', ta: 'சர்க்கரை நோயாளிகளின் சோர்வு நீக்கி ஆற்றல் அதிகரிப்பு' },
      { en: 'Gentle pregnancy discomfort & restful sleep', ta: 'கர்ப்பிணிப் பெண்களுக்கு பாதுகாப்பான ஓய்வு மற்றும் தூக்கம்' },
    ],
    includedTherapies: ['foot-reflexology', 'acupuncture', 'sujok-six-ki'],
    recommendedFor: {
      en: 'Senior citizens, diabetic patients, pregnant women, and sensitive individuals.',
      ta: 'மூத்த குடிமக்கள், நீரிழிவு நோயாளிகள், கர்ப்பிணிப் பெண்கள் மற்றும் அனைத்து வயதினரும்.',
    },
  },
  {
    id: 'pain-stress-reset',
    title: {
      en: 'Complete Pain & Stress Reset',
      ta: 'முழுமையான வலி & மன அழுத்த நிவாரண திட்டம்',
    },
    subtitle: {
      en: 'Multi-modality natural healing tailored to your symptoms',
      ta: 'உங்கள் அறிகுறிகளுக்கு ஏற்ப ஒருங்கிணைந்த இயற்கை சிகிச்சை',
    },
    focusAreas: [
      { en: 'Headache, toothache, stomach & menstrual pain', ta: 'தலைவலி, பல் வலி, வயிற்று வலி மற்றும் மாதவிடாய் வலி' },
      { en: 'Stress-induced body ache & sleep disturbance', ta: 'மன அழுத்தத்தால் வரும் உடல் வலி மற்றும் தூக்கமின்மை' },
      { en: 'Allergy, acne & holistic wellness maintenance', ta: 'ஒவ்வாமை, முகப்பரு மற்றும் ஒட்டுமொத்த உடல் நலன்' },
    ],
    includedTherapies: ['acupuncture', 'sujok-six-ki', 'foot-reflexology'],
    recommendedFor: {
      en: 'Patients dealing with multiple recurring pains or stress-linked lifestyle issues.',
      ta: 'பல்வேறு உடல் வலிகள் மற்றும் மன அழுத்தம் சார்ந்த பிரச்சனைகள் உள்ளவர்கள்.',
    },
  },
];
