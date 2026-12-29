import acupunctureImg from '../assets/therapy-acupuncture.jpg';
import chiropracticImg from '../assets/therapy-chiropractic.jpg';
import cuppingImg from '../assets/therapy-cupping.jpg';
import rajaVarmaImg from '../assets/therapy-raja-varma.jpg';
import reflexologyImg from '../assets/therapy-reflexology.jpg';
import scalpAcupunctureImg from '../assets/therapy-scalp-acupuncture.jpg';
import sujokImg from '../assets/therapy-sujok.jpg';
import type { BiText } from '../context/LanguageContext';

export const THERAPY_IMAGE_PRESETS: Array<{ key: string; label: string; src: string }> = [
  { key: 'chiropractic', label: 'Chiropractic Studio', src: chiropracticImg },
  { key: 'scalp-acupuncture', label: 'Scalp Acupuncture', src: scalpAcupunctureImg },
  { key: 'raja-varma', label: 'Raja Varma Heritage', src: rajaVarmaImg },
  { key: 'acupuncture', label: 'Acupuncture', src: acupunctureImg },
  { key: 'foot-reflexology', label: 'Foot Reflexology', src: reflexologyImg },
  { key: 'cupping', label: 'Cupping Vessels', src: cuppingImg },
  { key: 'sujok-six-ki', label: 'Sujok Hand Care', src: sujokImg },
];

export interface Therapy {
  id: string;
  image: string;
  name: BiText;
  badge?: BiText;
  shortDesc: BiText;
  whatIsIt: BiText;
  benefits: BiText[];
  suitableFor: BiText[];
  helpsWith: BiText[];
  priorBookingRequired?: boolean;
  highlight?: boolean;
}

export const THERAPIES: Therapy[] = [
  {
    id: 'chiropractic',
    image: chiropracticImg,
    name: {
      en: 'Chiropractic Therapy',
      ta: 'கைரோபிராக்டிக் தெரபி',
    },
    badge: {
      en: 'First Time in Sivakasi',
      ta: 'சிவகாசியில் முதல்முறையாக',
    },
    highlight: true,
    shortDesc: {
      en: 'Natural spine and joint alignment therapy to relieve nerve compression and restore posture.',
      ta: 'முதுகுத்தண்டு மற்றும் மூட்டு அமைப்பை சரியான நிலையில் கொண்டு வந்து நரம்பு செயல்பாட்டை மேம்படுத்தும் இயற்கை சிகிச்சை.',
    },
    whatIsIt: {
      en: 'Chiropractic therapy is a natural, hands-on healing method that aligns the spine and joints, releasing pressure on nerves and improving overall body mechanics.',
      ta: 'முதுகுத்தண்டு மற்றும் மூட்டு அமைப்பை சரியான நிலையில் கொண்டு வந்து, நரம்பு செயல்பாட்டை மேம்படுத்தும் ஒரு இயற்கை சிகிச்சை முறை ஆகும்.',
    },
    benefits: [
      { en: 'Relieves back, neck, and shoulder pain', ta: 'முதுகு, கழுத்து, தோள்பட்டை வலி குறையும்' },
      { en: 'Corrects body posture and alignment', ta: 'உடல் அமைப்பு / நிலை திருத்தம்' },
      { en: 'Reduces muscle tension and stiffness', ta: 'தசை இறுக்கம் குறையும்' },
      { en: 'Relieves nerve compression & sciatica', ta: 'நரம்பு அழுத்தம் தணியும்' },
      { en: 'Improves overall physical wellness', ta: 'ஒட்டுமொத்த உடல் நலம் மேம்படும்' },
    ],
    suitableFor: [
      { en: 'Neck, back, shoulder, hip & knee pain', ta: 'கழுத்து, முதுகு, தோள்பட்டை, இடுப்பு மற்றும் முழங்கால் வலி' },
      { en: 'Sciatic nerve pain & slipped disc strain', ta: 'சயாட்டிக் நரம்பு வலி' },
      { en: 'Joint stiffness & reduced mobility', ta: 'மூட்டு வலி மற்றும் உடல் செயல்பாடு குறைவு' },
      { en: 'Posture issues & daily routine discomfort', ta: 'தினசரி வாழ்க்கை சிரமம்' },
    ],
    helpsWith: [
      { en: 'Neck Pain', ta: 'கழுத்து வலி' },
      { en: 'Back Pain', ta: 'முதுகு வலி' },
      { en: 'Sciatica', ta: 'சயாட்டிக் வலி' },
      { en: 'Knee & Shoulder Pain', ta: 'முழங்கால் & தோள்பட்டை வலி' },
    ],
  },
  {
    id: 'scalp-acupuncture',
    image: scalpAcupunctureImg,
    name: {
      en: 'Scalp Acupuncture',
      ta: 'ஸ்கால்ப் அக்குபஞ்சர் (Scalp Acupuncture)',
    },
    badge: {
      en: 'Natural & Safe Therapy',
      ta: 'நரம்பியல் சிறப்பு சிகிச்சை',
    },
    shortDesc: {
      en: 'Specialized neuro-acupuncture targeting brain pathways, sensory organs, and mobility recovery.',
      ta: 'நரம்பியல் பாதிப்புகள், உணர்வு உறுப்புகள் சார்ந்த பிரச்சனைகள் மற்றும் உடல் வலிகளுக்கான சிறப்புச் சிகிச்சை முறை.',
    },
    whatIsIt: {
      en: 'Scalp Acupuncture stimulates specific reflex zones on the scalp connected to the central nervous system, supporting neurological recovery, sensory clarity, and muscular coordination.',
      ta: 'தலைப்பகுதியில் உள்ள நரம்பியல் தொடர்புடைய முக்கிய புள்ளிகளைத் தூண்டி, மூளை மற்றும் நரம்பு மண்டல செயல்பாட்டை மேம்படுத்தும் சிறப்பு அக்குபஞ்சர் சிகிச்சை.',
    },
    benefits: [
      { en: 'Supports recovery from stroke after-effects', ta: 'பக்கவாத பாதிப்புகள் குறைய உதவும்' },
      { en: 'Relieves facial nerve conditions', ta: 'முக நரம்பு பாதிப்புகள்' },
      { en: 'Eases chronic headache & migraine', ta: 'தலைவலி மற்றும் ஒற்றைத்தலைவலி' },
      { en: 'Improves arm/leg mobility & balance', ta: 'கை, கால் இயக்கக் குறைபாடுகள் & உடல் சமநிலை' },
      { en: 'Supports sensory recovery (speech, eyes, ears)', ta: 'பேச்சு, கண், காது, மூக்கு, வாய் தொடர்பான பிரச்சனைகள்' },
    ],
    suitableFor: [
      { en: 'Neurological & nerve-related conditions', ta: 'நரம்பியல் தொடர்பான பிரச்சனைகள்' },
      { en: 'Sensory deficits & muscle tightness', ta: 'உணர்வுத் திறன் குறைபாடுகள் & தசை இறுக்கம்' },
      { en: 'Widespread muscle, joint, neck & back pain', ta: 'உடல் முழுவதும் ஏற்படும் தசை, மூட்டு, கழுத்து, முதுகு வலிகள்' },
      { en: 'Arm, leg, and radiating nerve pain', ta: 'கை, கால் வலிகள் மற்றும் நரம்பு வலிகள்' },
    ],
    helpsWith: [
      { en: 'Stroke Recovery', ta: 'பக்கவாத பாதிப்பு' },
      { en: 'Migraine', ta: 'ஒற்றைத்தலைவலி' },
      { en: 'Facial Nerve', ta: 'முக நரம்பு பாதிப்பு' },
      { en: 'Balance & Mobility', ta: 'உடல் சமநிலை' },
    ],
  },
  {
    id: 'raja-varma',
    image: rajaVarmaImg,
    name: {
      en: 'Raja Varma Sarvanga Thadaval',
      ta: 'ராஜ வர்ம சர்வாங்கத் தடவல்',
    },
    badge: {
      en: 'Prior Appointment Required',
      ta: 'முன்பதிவு அவசியம்',
    },
    priorBookingRequired: true,
    shortDesc: {
      en: 'Royal traditional Varma full-body therapy to revitalize nerves, muscles, circulation, sleep, and immunity.',
      ta: 'மன்னர்கள் பயன்படுத்திய மருத்துவம் — உடல், மனம், நரம்பு, எலும்பு, தசைகள் மற்றும் முழுமையான நலனை மேம்படுத்தும் பாரம்பரிய வர்ம மசாஜ்.',
    },
    whatIsIt: {
      en: 'Rooted in ancient Tamil royal medicine (“மன்னர்கள் பயன்படுத்திய மருத்துவம்”), Raja Varma Sarvanga Thadaval harmonizes vital Varma energy points across the whole body to restore strength, calm, and deep immunity.',
      ta: 'மன்னர்கள் காலத்தில் பயன்படுத்தப்பட்ட பாரம்பரிய வர்ம மருத்துவ முறை; உடல், மனம், நரம்பு, எலும்பு, தசைகள் மற்றும் உடலின் முழுமையான நலனை மேம்படுத்துகிறது.',
    },
    benefits: [
      { en: 'Relieves deep body, joint, back & neck pain', ta: 'உடல், மூட்டு, முதுகு, கழுத்து வலியை குறைத்து நிவாரணம் அளிக்கும்' },
      { en: 'Eliminates nerve weakness & strengthens nerves', ta: 'நரம்பு தளர்ச்சியை நீக்கி நரம்பு மண்டலத்தை பலப்படுத்தும்' },
      { en: 'Relaxes tight muscles & lightens the body', ta: 'தசைகள் தளர்ச்சி நீங்கி உடலை இலகுவாக்கும்' },
      { en: 'Regulates blood circulation & refreshes energy', ta: 'இரத்த ஓட்டத்தை சீராக்கி உடல் புத்துணர்ச்சி & சுறுசுறுப்பு தரும்' },
      { en: 'Cures insomnia, reduces stress & boosts immunity', ta: 'தூக்கமின்மை மற்றும் மன அழுத்தத்தை போக்கி நோய் எதிர்ப்பு சக்தியை உயர்த்தும்' },
    ],
    suitableFor: [
      { en: 'Chronic fatigue, low energy & burnout', ta: 'உடலின் சோர்வு மற்றும் சலிப்பு உள்ளவர்கள்' },
      { en: 'Insomnia, anxiety & mental stress', ta: 'தூக்கமின்மை, மன அழுத்தம், கவலை உள்ளவர்கள்' },
      { en: 'Nerve weakness & muscular stiffness', ta: 'நரம்பு மற்றும் தசை தளர்ச்சி உள்ளவர்கள்' },
      { en: 'Joint, back & cervical discomfort', ta: 'மூட்டு, முதுகு, கழுத்து வலி உள்ளவர்கள்' },
    ],
    helpsWith: [
      { en: 'Deep Relaxation', ta: 'மன அமைதி' },
      { en: 'Insomnia', ta: 'தூக்கமின்மை' },
      { en: 'Nerve Strength', ta: 'நரம்பு பலம்' },
      { en: 'Immunity', ta: 'நோய் எதிர்ப்பு சக்தி' },
    ],
  },
  {
    id: 'acupuncture',
    image: acupunctureImg,
    name: {
      en: 'Acupuncture',
      ta: 'அக்குபஞ்சர் (Acupuncture)',
    },
    badge: {
      en: 'Wonder of Natural Healing',
      ta: 'இயற்கையின் அற்புத சிகிச்சை',
    },
    shortDesc: {
      en: 'Fine sterile needles placed at key meridian points to awaken the body’s natural healing response.',
      ta: 'உடலில் உள்ள முக்கிய ஆற்றல் புள்ளிகளில் மெல்லிய ஊசிகளை செலுத்தி, இயற்கை குணமடையும் சக்தியை தூண்டும் சிகிச்சை.',
    },
    whatIsIt: {
      en: 'Acupuncture gently stimulates specific energy points across the body using ultra-fine needles to balance flow, calm pain signals, boost immunity, and accelerate natural healing.',
      ta: 'உடலில் உள்ள முக்கிய ஆற்றல் புள்ளிகளில் மெல்லிய ஊசிகளை செலுத்தி, உடலின் இயற்கை குணமடையும் சக்தியை தூண்டுவதே அக்குபஞ்சர் ஆகும்.',
    },
    benefits: [
      { en: 'Natural pain relief without medication', ta: 'வலி நிவாரணம்' },
      { en: 'Reduces stress & improves sleep quality', ta: 'மனஅழுத்தம் குறைவு & தூக்கம் மேம்பாடு' },
      { en: 'Improves blood circulation & energy levels', ta: 'இரத்த ஓட்டம் மேம்பாடு & உடல் சக்தி அதிகரிப்பு' },
      { en: 'Boosts natural immunity & overall health', ta: 'நோய் எதிர்ப்பு சக்தி உயர்வு & ஒட்டுமொத்த நலம்' },
    ],
    suitableFor: [
      { en: 'Chronic pain, joint & muscle pain sufferers', ta: 'நீண்ட நாள் வலி, மூட்டு மற்றும் தசை வலி உள்ளவர்கள்' },
      { en: 'People with stress & insomnia', ta: 'மனஅழுத்தம், தூக்கமின்மை உள்ளவர்கள்' },
      { en: 'Diabetic patients & allergy/acne concerns', ta: 'சர்க்கரை நோயாளிகள் & முகப்பரு, ஒவ்வாமை பிரச்சனைகள் உள்ளவர்கள்' },
      { en: 'Safe for all age groups', ta: 'அனைத்துப் பருவத்தினரும் எடுத்துக்கொள்ளலாம்' },
    ],
    helpsWith: [
      { en: 'Back & Neck Pain', ta: 'முதுகு & கழுத்து வலி' },
      { en: 'Knee Pain', ta: 'மூட்டு வலி' },
      { en: 'Headache', ta: 'தலைவலி' },
      { en: 'Insomnia & Stress', ta: 'தூக்கமின்மை & மன அழுத்தம்' },
    ],
  },
  {
    id: 'foot-reflexology',
    image: reflexologyImg,
    name: {
      en: 'Foot Reflexology',
      ta: 'பாத அழுத்த சிகிச்சை (Foot Reflexology)',
    },
    badge: {
      en: 'All Ages Welcome',
      ta: 'அனைத்து வயதினருக்கும்',
    },
    shortDesc: {
      en: 'Targeted pressure on reflex zones of the feet to restore internal organ harmony and deep calm.',
      ta: 'உங்கள் பாதங்களில் மறைந்திருக்கும் ஆரோக்கிய ரகசியம் — பாதத்தின் குறிப்பிட்ட புள்ளிகளில் அழுத்தம் கொடுத்து உள் உறுப்புகளை சீராக்கும் சிகிச்சை.',
    },
    whatIsIt: {
      en: 'Foot Reflexology applies soothing, calibrated pressure to reflex points mapped to your internal organs, promoting circulation, deep relaxation, and holistic balance.',
      ta: 'பாதத்தின் குறிப்பிட்ட புள்ளிகளில் அழுத்தம் கொடுத்து, உடலின் உள் உறுப்புகளின் செயல்பாட்டை சீராக்கும் இயற்கை சிகிச்சை முறையாகும்.',
    },
    benefits: [
      { en: 'Reduces stress & mental fatigue', ta: 'மன அழுத்தம் குறையும்' },
      { en: 'Relieves body, back, neck & knee pain', ta: 'உடல் வலி குறையும்' },
      { en: 'Improves blood circulation & energy', ta: 'இரத்த ஓட்டம் மேம்படும் & உடல் ஆற்றல் அதிகரிக்கும்' },
      { en: 'Promotes restful sleep & whole-body wellness', ta: 'தூக்கம் நன்றாக வரும் & முழு உடல் நலம் மேம்படும்' },
    ],
    suitableFor: [
      { en: 'Body pain (back, neck, shoulder, legs)', ta: 'உடல் வலி உள்ளவர்கள் (முதுகு, கழுத்து, தோள், கால்)' },
      { en: 'Chronic tiredness & low energy', ta: 'அதிக சோர்வு உள்ளவர்கள்' },
      { en: 'Diabetic patients & senior citizens', ta: 'நீரிழிவு நோயாளிகள் & மூத்தவர்கள்' },
      { en: 'Pregnant women & all age groups', ta: 'கர்ப்பிணிப் பெண்கள் & எந்த வயதினரும்' },
    ],
    helpsWith: [
      { en: 'Back & Neck Pain', ta: 'முதுகு & கழுத்து வலி' },
      { en: 'Knee Pain', ta: 'மூட்டு வலி' },
      { en: 'Headache', ta: 'தலைவலி' },
      { en: 'Insomnia & Stress', ta: 'தூக்கமின்மை & மன அழுத்தம்' },
    ],
  },
  {
    id: 'cupping',
    image: cuppingImg,
    name: {
      en: 'Cupping Therapy',
      ta: 'கப்பிங் தெரபி (Cupping Therapy)',
    },
    badge: {
      en: 'Prior Appointment Required',
      ta: 'முன்பதிவு அவசியம்',
    },
    priorBookingRequired: true,
    shortDesc: {
      en: 'Traditional therapy that regulates impaired blood circulation, detoxifies, and boosts natural immunity.',
      ta: 'பாரம்பரிய மருத்துவமான கப்பிங் தெரபி — உடல் நலத்திற்கு இயற்கையான வழி; இரத்த ஓட்டத்தை சீராக்கி நோய் எதிர்ப்பு சக்தியை அதிகரிக்கும்.',
    },
    whatIsIt: {
      en: 'Cupping Therapy is a traditional healing method that restores impaired blood circulation, relieves deep muscle stiffness, clears accumulated toxins, and strengthens the body’s natural immunity.',
      ta: 'உடலில் உள்ள பாதிக்கப்பட்ட இரத்த ஓட்டத்தை சீராக்கி, நோய் எதிர்ப்பு சக்தியை அதிகரிக்கும் பாரம்பரிய சிகிச்சை முறையாகும்.',
    },
    benefits: [
      { en: 'Improves blood circulation throughout the body', ta: 'இரத்த ஓட்டத்தை மேம்படுத்தும்' },
      { en: 'Reduces muscle pain and muscle stiffness', ta: 'தசை வலி மற்றும் தசை இறுக்கத்தை குறைக்கும்' },
      { en: 'Removes accumulated toxins from the body', ta: 'உடலில் தேங்கியுள்ள நச்சுகளை நீக்கும்' },
      { en: 'Boosts natural immunity', ta: 'நோய் எதிர்ப்பு சக்தியை அதிகரிக்கும்' },
      { en: 'Rejuvenates and refreshes the whole body', ta: 'உடலுக்கு புத்துணர்ச்சி அளிக்கும்' },
    ],
    suitableFor: [
      { en: 'People with muscle pain and joint pain', ta: 'தசை வலி, மூட்டு வலி உள்ளவர்கள்' },
      { en: 'People with neck, shoulder, and back pain', ta: 'கழுத்து, தோள், முதுகு வலி உள்ளவர்கள்' },
      { en: 'People with headache and migraine', ta: 'தலைவலி, ஒற்றைத் தலைவலி உள்ளவர்கள்' },
      { en: 'People with body fatigue and chronic tiredness', ta: 'உடல் சோர்வு, அதிக சோர்வுள்ளவர்கள்' },
      { en: 'People with low immunity', ta: 'நோய் எதிர்ப்பு சக்தி குறைவாக உள்ளவர்கள்' },
    ],
    helpsWith: [
      { en: 'Back Pain', ta: 'முதுகு வலி' },
      { en: 'Neck Pain', ta: 'கழுத்து வலி' },
      { en: 'Joint / Knee Pain', ta: 'மூட்டு வலி' },
      { en: 'Headache', ta: 'தலைவலி' },
      { en: 'Body Fatigue', ta: 'உடல் சோர்வு' },
    ],
  },
  {
    id: 'sujok-six-ki',
    image: sujokImg,
    name: {
      en: 'Sujok Six Ki Therapy',
      ta: 'சஜோக் சிக்ஸ் கி (Sujok Six Ki)',
    },
    shortDesc: {
      en: 'Hand & foot micro-system energy therapy balancing the body’s six vital energies for quick pain relief.',
      ta: 'கை மற்றும் பாதங்களில் உள்ள சூட்சுமப் புள்ளிகள் மூலம் உடலின் ஆறு ஆற்றல்களை சமநிலைப்படுத்தும் நவீன இயற்கை சிகிச்சை.',
    },
    whatIsIt: {
      en: 'Sujok Six Ki maps the entire human body onto the hands and feet, gently balancing energy imbalances for rapid relief of pain, digestive trouble, menstrual discomfort, and stress.',
      ta: 'உடலின் அனைத்து உறுப்புகளின் பிரதிபலிப்புப் புள்ளிகளும் கை, கால்களில் உள்ளன என்ற அடிப்படையில் விரைவான நிவாரணம் அளிக்கும் சிகிச்சை.',
    },
    benefits: [
      { en: 'Fast, gentle relief via hand/foot correspondence points', ta: 'கை, கால் புள்ளிகள் வழியாக விரைவான வலி நிவாரணம்' },
      { en: 'Balances internal energy & emotional stress', ta: 'உள் ஆற்றல் சமநிலை மற்றும் மன அமைதி' },
      { en: 'Effective for localized & internal discomfort', ta: 'உள் உறுப்பு வலிகள் மற்றும் மூட்டு வலிகளுக்கு சிறந்தது' },
    ],
    suitableFor: [
      { en: 'Headache, toothache, stomach & menstrual pain', ta: 'தலைவலி, பல் வலி, வயிற்று வலி, மாதவிடாய் வலி' },
      { en: 'Finger, wrist, elbow & knee pain', ta: 'விரல், மணிக்கட்டு, முழங்கை மற்றும் மூட்டு வலி' },
    ],
    helpsWith: [
      { en: 'Joint & Finger Pain', ta: 'விரல் & மூட்டு வலி' },
      { en: 'Migraine & Toothache', ta: 'தலைவலி & பல் வலி' },
      { en: 'Menstrual & Stomach Pain', ta: 'மாதவிடாய் & வயிற்று வலி' },
    ],
  },
];
