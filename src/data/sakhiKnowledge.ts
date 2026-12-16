export type SakhiLanguage = 'en' | 'hi';

export interface SakhiResponse {
  text: string;
  isEmergency: boolean;
  showBookingCta: boolean;
  sources?: string[];
}

/**
 * Optional service adapter interface for future LLM integration.
 * In this prototype, all responses are generated locally via curated rules.
 */
export interface HealthAssistantAdapter {
  generateResponse(query: string, language: SakhiLanguage): Promise<SakhiResponse>;
}

const EMERGENCY_PATTERNS: RegExp[] = [
  /severe\s*(bleed|bleading|hemorrhage|pain|abdominal|pelvic|cramp)/i,
  /heavy\s*(bleed|bleading|flow)/i,
  /soak(ing)?\s*(through\s*)?(a\s*)?pad/i,
  /faint(ing|ed)?|pass(ed)?\s*out|unconsci?ous|dizz(y|iness)/i,
  /chest\s*pain|difficulty\s*breath|shortness\s*of\s*breath/i,
  /high\s*fever|seizure|blurred\s*vision/i,
  /bleed(ing)?\s*(during|in)\s*pregnan/i,
  /can'?t\s*stand.*pain|unbearable\s*pain/i,
  // Hinglish & Hindi patterns
  /bahut\s*(jyada\s*)?(khoon|bleeding)/i,
  /te[zj]\s*(pet\s*)?dard/i,
  /behosh|chakkar|saans\s*lene\s*me/i,
  /garbhavastha\s*me\s*khoon/i,
  /बहुत\s*ज्यादा\s*खून|तेज\s*दर्द|बेहोश|चक्कर|गर्भावस्था\s*में\s*खून|सांस/i,
];

interface KnowledgeTopic {
  id: string;
  patterns: RegExp[];
  en: string;
  hi: string;
  sources: string[];
  showBookingCta?: boolean;
}

const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'menstrual_hygiene',
    patterns: [/hygiene|pad|pads|sanitary|clean|change|स्वच्छता|पैड|सैनिटरी|safai/i],
    en: `**Menstrual Hygiene Basics**\n• Change pads every 4–6 hours (or sooner if flow is heavy) to prevent irritation and infections.\n• Wash the external intimate area with plain lukewarm water; avoid harsh scented soaps.\n• Always wash hands before and after changing menstrual products.\n• Dispose of used pads wrapped in paper/bio-pouches in a waste bin—never flush them.`,
    hi: `**मासिक धर्म स्वच्छता (Menstrual Hygiene)**\n• संक्रमण और जलन से बचने के लिए हर 4–6 घंटे में पैड बदलें।\n• बाहरी हिस्से को साफ गुनगुने पानी से धोएं; तेज खुशबू वाले साबुन से बचें।\n• पैड बदलने से पहले और बाद में हाथ जरूर धोएं।\n• इस्तेमाल किए गए पैड को कागज या पाउच में लपेटकर कूड़ेदान में डालें—टॉयलेट में न बहाएं।`,
    sources: ['WHO Menstrual Health Guidance', 'MoHFW India Menstrual Hygiene Scheme'],
  },
  {
    id: 'irregular_periods',
    patterns: [/irregular|late|missed|cycle|अनियमित|पीरियड\s*देरी|मिस|delay/i],
    en: `**Irregular Periods**\nOccasional cycle variations (a few days early or late) can happen due to stress, travel, sleep changes, or nutrition. However, if your cycle is frequently shorter than 21 days, longer than 35 days, or you miss periods for 3+ months, consult a gynaecologist for proper evaluation.`,
    hi: `**अनियमित पीरियड्स (Irregular Periods)**\nतनाव, नींद की कमी, यात्रा या खान-पान में बदलाव के कारण कभी-कभी पीरियड्स थोड़े आगे-पीछे हो सकते हैं। लेकिन यदि आपका चक्र बार-बार 21 दिन से कम या 35 दिन से अधिक का है, या 3 महीने से अधिक समय तक पीरियड्स नहीं आए हैं, तो डॉक्टर से सलाह लें।`,
    sources: ['ACOG Menstrual Cycle Education', 'FOGSI India Guidelines'],
    showBookingCta: true,
  },
  {
    id: 'pcos',
    patterns: [/pcos|pcod|cyst|acne|पीसीओएस|पीसीओडी/i],
    en: `**PCOS Awareness**\nPolycystic Ovary Syndrome (PCOS) is a common hormonal condition. Common signs include irregular periods, excess facial/body hair, acne, or weight changes. Balanced nutrition, regular physical activity, and medical guidance from a gynaecologist help manage symptoms effectively.`,
    hi: `**PCOS जागरूकता**\nPCOS एक आम हार्मोनल स्थिति है। इसके लक्षणों में अनियमित पीरियड्स, मुंहासे, या वजन में बदलाव शामिल हो सकते हैं। संतुलित आहार, नियमित व्यायाम और स्त्री रोग विशेषज्ञ की सलाह से इसे बेहतर तरीके से संभाला जा सकता है।`,
    sources: ['WHO PCOS Fact Sheet', 'International Evidence-Based PCOS Guideline'],
    showBookingCta: true,
  },
  {
    id: 'pregnancy_care',
    patterns: [/pregnan|antenatal|trimester|folic|गर्भावस्था|प्रेग्नेंसी|गर्भवती/i],
    en: `**Pregnancy Care Essentials**\n• Regular antenatal checkups (ANC) are essential throughout all three trimesters.\n• Clinicians commonly recommend folic acid, iron, and calcium as part of routine maternal care.\n• Stay hydrated, eat iron- and protein-rich foods, and avoid self-medication.\n• Use Hervana's Pregnancy Care Tracker for educational week-by-week guidance, and book regular hospital checkups.`,
    hi: `**गर्भावस्था की देखभाल**\n• तीनों तिमाहियों में नियमित प्रसवपूर्व जांच (ANC) बहुत जरूरी है।\n• डॉक्टर आमतौर पर फोलिक एसिड, आयरन और कैल्शियम की सलाह देते हैं।\n• पर्याप्त पानी पिएं, पौष्टिक आहार लें और बिना डॉक्टर की सलाह के कोई दवा न लें।`,
    sources: ['MoHFW India Antenatal Care Guidelines', 'WHO Recommendations on Antenatal Care'],
    showBookingCta: true,
  },
  {
    id: 'cramps',
    patterns: [/cramp|cramps|pain|dysmenorrhea|दर्द|ऐंठन|पेट\s*दर्द/i],
    en: `**Managing Menstrual Cramps**\nMild to moderate cramps are common during the first 1–2 days of menstruation. Helpful comfort measures include:\n• Applying a warm heating pad or hot water bottle on the lower abdomen.\n• Gentle stretching, light walking, and staying hydrated.\n• If cramps are severe, worsen over time, or interfere with daily life, please consult a doctor.`,
    hi: `**पीरियड क्रैम्प्स (ऐंठन) में राहत**\nपीरियड्स के पहले 1–2 दिनों में हल्का दर्द सामान्य है:\n• पेट के निचले हिस्से पर गर्म पानी की बोतल या हीटिंग पैड से सिकाई करें।\n• हल्का व्यायाम करें और पर्याप्त पानी पिएं।\n• यदि दर्द बहुत तेज हो या रोजमर्रा के काम में बाधा डाले, तो डॉक्टर को दिखाएं।`,
    sources: ['ACOG Dysmenorrhea FAQ'],
    showBookingCta: true,
  },
  {
    id: 'anaemia',
    patterns: [/anaemia|anemia|iron|fatigue|weakness|एनीमिया|खून\s*की\s*कमी|कमजोरी/i],
    en: `**Anaemia Awareness**\nIron-deficiency anaemia is common among women and adolescent girls in India. Signs can include persistent tiredness, pale skin, or dizziness. Iron-rich foods (spinach, lentils, jaggery, dates, fortified grains) paired with Vitamin C (amla, lemon) support iron absorption. A simple blood test at a clinic can check haemoglobin levels.`,
    hi: `**एनीमिया (खून की कमी) जागरूकता**\nमहिलाओं और किशोरियों में आयरन की कमी आम है। इसके लक्षणों में लगातार थकान, चक्कर आना या कमजोरी शामिल हैं। पालक, दालें, गुड़, खजूर और विटामिन-C (आंवला, नींबू) से भरपूर आहार लें। हीमोग्लोबिन की जांच के लिए डॉक्टर से मिलें।`,
    sources: ['Anaemia Mukt Bharat (MoHFW India)', 'WHO Anaemia Fact Sheet'],
    showBookingCta: true,
  },
  {
    id: 'sustainable_products',
    patterns: [/cup|cloth|biodegradable|sustainable|eco|पर्यावरण|कप|कपड़े/i],
    en: `**Sustainable Menstrual Products**\n• **Biodegradable Pads:** Plant-based alternatives that reduce conventional plastic exposure.\n• **Reusable Cloth Pads:** Washable organic cotton pads that last 18–24 months.\n• **Menstrual Cups:** Medical-grade silicone cups offering 8–10 hours of protection.\nAlways sterilize cups before each cycle and sun-dry cloth pads completely.`,
    hi: `**टिकाऊ मासिक धर्म उत्पाद**\n• **बायोडिग्रेडेबल पैड:** पौधों पर आधारित विकल्प जो प्लास्टिक का उपयोग कम करते हैं।\n• **रीयूजेबल क्लॉथ पैड:** धोने योग्य कॉटन पैड जो 18–24 महीने तक चलते हैं।\n• **मेंस्ट्रुअल कप:** मेडिकल-ग्रेड सिलिकॉन कप जो 8–10 घंटे तक सुरक्षा देते हैं।`,
    sources: ['UNFPA Menstrual Health & Sustainability Brief'],
  },
  {
    id: 'postpartum',
    patterns: [/postpartum|delivery|after\s*birth|new\s*mother|प्रसव\s*के\s*बाद|डिलीवरी/i],
    en: `**Postpartum Care**\nAfter childbirth, rest, hydration, and gentle hygiene are vital. Use extra-absorbent maternity pads for postpartum bleeding (lochia), keep the perineal area clean with lukewarm water, and attend your scheduled postnatal checkup. Seek immediate care if you experience fever, foul-smelling discharge, or heavy bleeding.`,
    hi: `**प्रसव के बाद की देखभाल (Postpartum Care)**\nडिलीवरी के बाद आराम, पर्याप्त पानी और स्वच्छता बहुत जरूरी है। भारी ब्लीडिंग के लिए मैटरनिटी पैड का उपयोग करें और नियमित पोस्टनेटल जांच कराएं। तेज बुखार या अधिक रक्तस्राव होने पर तुरंत डॉक्टर से संपर्क करें।`,
    sources: ['WHO Postnatal Care Guidelines'],
    showBookingCta: true,
  },
];

export const SUGGESTED_QUESTIONS: Record<SakhiLanguage, string[]> = {
  en: [
    'How often should I change a sanitary pad?',
    'What are common signs of PCOS?',
    'How can I manage menstrual cramps safely?',
    'What should I know about pregnancy care?',
    'Tell me about anaemia awareness',
    'How do I use sustainable menstrual products?',
  ],
  hi: [
    'सैनिटरी पैड कितनी देर में बदलना चाहिए?',
    'PCOS के सामान्य लक्षण क्या हैं?',
    'पीरियड्स के दर्द में राहत कैसे पाएं?',
    'गर्भावस्था में किन बातों का ध्यान रखें?',
    'एनीमिया (खून की कमी) के बारे में बताएं',
  ],
};

export const localSakhiAdapter: HealthAssistantAdapter = {
  async generateResponse(query: string, language: SakhiLanguage): Promise<SakhiResponse> {
    const normalized = query.trim();

    const isEmergency = EMERGENCY_PATTERNS.some((rx) => rx.test(normalized));

    if (isEmergency) {
      return {
        isEmergency: true,
        showBookingCta: true,
        sources: ['Clinical Red-Flag Triage Guidance (Requires Clinical Review)'],
        text:
          language === 'hi'
            ? `⚠️ **तत्काल चिकित्सा सहायता की सलाह**\nआपके द्वारा बताए गए लक्षण गंभीर हो सकते हैं। कृपया चैटबॉट पर निर्भर न रहें—तुरंत नजदीकी अस्पताल या आपातकालीन चिकित्सा सेवा से संपर्क करें। (नोट: कीवर्ड-आधारित जांच पूर्ण सुरक्षा की गारंटी नहीं देती।)`
            : `⚠️ **Urgent Medical Attention Recommended**\nThe symptoms you described may require prompt professional medical evaluation. Please do not rely on a chatbot—seek urgent care at the nearest hospital or emergency clinic immediately. (Note: Automated keyword detection does not guarantee safety.)`,
      };
    }

    for (const topic of KNOWLEDGE_TOPICS) {
      if (topic.patterns.some((rx) => rx.test(normalized))) {
        return {
          isEmergency: false,
          showBookingCta: Boolean(topic.showBookingCta),
          sources: topic.sources,
          text: language === 'hi' ? topic.hi : topic.en,
        };
      }
    }

    // Safe fallback for unsupported medical questions
    return {
      isEmergency: false,
      showBookingCta: true,
      sources: ['Hervana Educational Scope Policy (Requires Clinical Review)'],
      text:
        language === 'hi'
          ? `क्षमा करें, मैं इस विशिष्ट चिकित्सा प्रश्न का उत्तर देने या निदान/दवा की सलाह देने में सक्षम नहीं हूँ। कृपया किसी योग्य डॉक्टर या स्त्री रोग विशेषज्ञ से परामर्श लें। आप नीचे दिए गए बटन से परामर्श बुक कर सकती हैं।`
          : `I cannot answer this specific medical question, diagnose conditions, or recommend medications. For personalized medical advice, please consult a qualified doctor or gynaecologist. You can book a simulated consultation below.`,
    };
  },
};
