import type { BiText } from '../context/LanguageContext';

export const CLINIC_INFO = {
  name: {
    en: 'Smile Wellness Center',
    ta: 'ஸ்மைல் வெல்னஸ் சென்டர்',
  },
  motto: {
    en: 'Health • Balance • Happiness',
    ta: 'ஆரோக்கியம் • சமநிலை • மகிழ்ச்சி',
  },
  tagline: {
    en: 'Heal Naturally... Live Better...',
    ta: 'வலியை குறைத்து... வாழ்வை மேம்படுத்துங்கள்...',
  },
  secondaryTagline: {
    en: 'Pain-Free Life... Live Well Together...',
    ta: 'வலியில்லா வாழ்க்கை... நலமுடன் வாழ்வோம்...',
  },
  address: {
    en: 'No. 1085, P.K.N. Road, Solai Colony, Sivakasi – 626189',
    ta: 'எண். 1085, பி.கே.என். சாலை, சோலை காலனி, சிவகாசி – 626189',
  },
  phoneDisplay: '90879 08081',
  phoneHref: 'tel:+919087908081',
  whatsappHref:
    'https://wa.me/919087908081?text=Hello%20Smile%20Wellness%20Center%2C%20I%20would%20like%20to%20know%20more%20about%20your%20therapies%20and%20facilities.',
  hours: {
    en: 'Monday – Saturday: 9:30 AM – 8:00 PM | Sunday: By Prior Appointment',
    ta: 'திங்கள் – சனி: காலை 9:30 – இரவு 8:00 | ஞாயிறு: முன்பதிவு மூலம்',
  },
};

export const WHY_CHOOSE_US: Array<{ title: BiText; description: BiText }> = [
  {
    title: {
      en: 'Traditional & Modern Integrated Care',
      ta: 'பாரம்பரியமும் நவீனமும் ஒருங்கிணைந்த சிகிச்சை',
    },
    description: {
      en: 'Combining time-tested Raja Varma and Acupuncture wisdom with modern Chiropractic and Sujok Six Ki.',
      ta: 'பாரம்பரிய வர்மம் மற்றும் அக்குபஞ்சர் முறைகளுடன் நவீன கைரோபிராக்டிக் மற்றும் சுஜோக் சிக்ஸ் கி சிகிச்சை.',
    },
  },
  {
    title: {
      en: '100% Natural & Safe Therapies',
      ta: 'பாதுகாப்பான மற்றும் இயற்கை முறை',
    },
    description: {
      en: 'Drug-free, non-invasive therapies designed to activate your body’s natural self-healing ability.',
      ta: 'மருந்துகள் இன்றி உடலின் இயற்கையான குணமடையும் சக்தியைத் தூண்டும் பாதுகாப்பான இயற்கை சிகிச்சை.',
    },
  },
  {
    title: {
      en: 'Expert Consultation & Personalized Plans',
      ta: 'நிபுணர் ஆலோசனை மற்றும் தனிப்பட்ட சிகிச்சை',
    },
    description: {
      en: 'Every session is tailored to your exact pain points, age, and medical history.',
      ta: 'உங்கள் வலி, வயது மற்றும் உடல்நிலைக்கு ஏற்ப தனிப்பட்ட சிகிச்சைத் திட்டம் வழங்கப்படுகிறது.',
    },
  },
  {
    title: {
      en: 'Lasting Relief & Better Quality of Life',
      ta: 'நிரந்தர நிவாரணம் & சிறந்த வாழ்க்கைத் தரம்',
    },
    description: {
      en: 'Focused on root-cause alignment, nerve balance, restorative sleep, and everyday mobility.',
      ta: 'வலியின் மூல காரணத்தை சரி செய்து, நரம்பு சமநிலை, நல்ல தூக்கம் மற்றும் சுறுசுறுப்பான வாழ்வைத் தருகிறோம்.',
    },
  },
];
