export const traitBuckets = {
  secure_attachment: ["secure", "secure_money", "balanced_comm", "transparent"],
  anxious_attachment: ["anxious", "anxious_high", "anxious_money"],
  avoidant_attachment: [
    "avoidant",
    "avoidant_comm",
    "avoidant_intimacy",
    "avoidant_money",
  ],
  conflict_healthy: ["collaborative", "regulated", "diplomatic"],
  conflict_unhealthy: ["aggressive", "stonewalling", "resentment", "reactive"],
  family_traditional: ["joint", "traditional", "traditional_culture", "devout"],
  family_modern: ["nuclear", "egalitarian", "independent", "progressive"],
  financially_aligned: ["transparent", "balanced_finance", "secure_money"],
  emotionally_mature: [
    "secure",
    "regulated",
    "emotional_primary",
    "purpose_driven",
  ],
  growth_oriented: [
    "growth",
    "career_driven",
    "lifelong_learner",
    "growth_finance",
  ],
};

export function calculateScores(answers, questions) {
  const counts = {};
  Object.keys(traitBuckets).forEach((k) => (counts[k] = 0));
  let total = 0;

  Object.keys(answers).forEach((qi) => {
    if (!questions[qi]) return;
    const tag = questions[qi].opts[answers[qi]]?.tag;
    if (!tag) return;
    total++;
    Object.keys(traitBuckets).forEach((bucket) => {
      if (traitBuckets[bucket].includes(tag)) counts[bucket]++;
    });
  });

  const scores = {};
  const base = total > 0 ? total * 0.15 : 1;
  Object.keys(counts).forEach((k) => {
    scores[k] = Math.min(100, Math.round((counts[k] / base) * 100));
  });

  scores.overall = Math.round(
    (scores.secure_attachment +
      scores.conflict_healthy +
      scores.emotionally_mature +
      scores.financially_aligned) /
      4,
  );
  scores.stability = Math.round(
    (scores.secure_attachment + scores.conflict_healthy) / 2,
  );
  scores.growth = scores.growth_oriented;

  return scores;
}

export function getPersonality(scores) {
  if (scores.emotionally_mature > 65 && scores.conflict_healthy > 55)
    return { key: "steady", en: "The Steady Companion", hi: "स्थिर साथी" };
  if (scores.secure_attachment > 65 && scores.family_traditional > 50)
    return { key: "nurturer", en: "The Devoted Nurturer", hi: "समर्पित पोषक" };
  if (scores.growth_oriented > 60 && scores.family_modern > 55)
    return { key: "growth", en: "The Growth Partner", hi: "विकास साथी" };
  if (scores.avoidant_attachment > 50 || scores.conflict_unhealthy > 50)
    return {
      key: "independent",
      en: "The Independent Achiever",
      hi: "स्वतंत्र उपलब्धिकर्ता",
    };
  if (scores.emotionally_mature > 55 && scores.growth_oriented > 55)
    return {
      key: "visionary",
      en: "The Reflective Visionary",
      hi: "विचारशील दूरदर्शी",
    };
  return {
    key: "adaptive",
    en: "The Adaptive Balancer",
    hi: "अनुकूल संतुलनकर्ता",
  };
}

export const insights = {
  nurturer: {
    en: [
      "You have a deep, natural instinct to nurture and protect those you love.",
      "Family harmony is your sanctuary — you thrive when your home is filled with love.",
      "Your greatest strength is emotional availability — you show up when it matters most.",
      "Watch for tendencies to over-give or lose yourself in caring for others.",
      "In marriage, you need a partner who sees and appreciates your quiet acts of love.",
    ],
    hi: [
      "आपमें उन लोगों की देखभाल करने की गहरी प्राकृतिक प्रवृत्ति है जिन्हें आप प्यार करते हैं।",
      "पारिवारिक सौहार्द आपका अभयारण्य है।",
      "आपकी सबसे बड़ी शक्ति भावनात्मक उपलब्धता है।",
      "अत्यधिक देने की प्रवृत्ति पर ध्यान दें।",
      "विवाह में आपको एक ऐसे साथी की जरूरत है जो आपके प्यार की सराहना करे।",
    ],
  },
  growth: {
    en: [
      "You are someone who is always evolving, and you want a partner who shares that hunger.",
      "You bring curiosity and enthusiasm to relationships — you are never complacent.",
      "You value deep conversations, shared learning, and mutual inspiration.",
      "Be mindful of expecting others to grow at your pace — compassion includes patience.",
      "Your ideal marriage is a partnership of equals who challenge and uplift each other.",
    ],
    hi: [
      "आप हमेशा विकसित होते रहते हैं और ऐसा साथी चाहते हैं जो आपकी भूख साझा करे।",
      "आप रिश्तों में जिज्ञासा और उत्साह लाते हैं।",
      "आप गहरी बातचीत और पारस्परिक प्रेरणा को महत्व देते हैं।",
      "दूसरों से अपनी गति से बढ़ने की उम्मीद न करें।",
      "आपका आदर्श विवाह समान भागीदारों की साझेदारी है।",
    ],
  },
  steady: {
    en: [
      "You are the anchor in any relationship — stable, reliable, and deeply trustworthy.",
      "Your emotional maturity means you rarely let conflict spiral out of control.",
      "You create safety for others simply by being who you are — steady and grounded.",
      "Sometimes your calm can be mistaken for indifference — express emotion more openly.",
      "Your marriage will thrive on mutual respect and shared routines.",
    ],
    hi: [
      "आप किसी भी रिश्ते में लंगर हैं — स्थिर, विश्वसनीय और भरोसेमंद।",
      "आपकी भावनात्मक परिपक्वता कमाल की है।",
      "आप अपनी उपस्थिति मात्र से दूसरों के लिए सुरक्षा बनाते हैं।",
      "आपकी शांति को कभी-कभी उदासीनता समझा जा सकता है।",
      "आपका विवाह पारस्परिक सम्मान पर फलेगा-फूलेगा।",
    ],
  },
  independent: {
    en: [
      "You have a strong sense of self and high personal standards.",
      "You are driven, capable, and self-reliant — qualities that command respect.",
      "In love, learning to share control and vulnerability is your most important journey.",
      "You thrive with a partner who is equally confident.",
      "Marriage will deepen you — if you let it challenge your edges.",
    ],
    hi: [
      "आपमें स्वयं की प्रबल भावना और उच्च व्यक्तिगत मानक हैं।",
      "आप प्रेरित, सक्षम और आत्मनिर्भर हैं।",
      "प्रेम में नियंत्रण और संवेदनशीलता साझा करना सीखना महत्वपूर्ण है।",
      "आप ऐसे साथी के साथ फलते-फूलते हैं जो समान रूप से आत्मविश्वासी हो।",
      "विवाह आपको गहरा करेगा — अगर आप इसे अनुमति दें।",
    ],
  },
  visionary: {
    en: [
      "You see beyond the ordinary — you dream big and think deeply about the future.",
      "Your reflective nature means you bring wisdom to difficult situations.",
      "You crave a relationship that feels meaningful, not just comfortable.",
      "Practice being present — not every moment needs to be analyzed.",
      "Your ideal partner matches your depth while also bringing lightness.",
    ],
    hi: [
      "आप साधारण से परे देखते हैं — आप बड़े सपने देखते हैं।",
      "आपकी चिंतनशील प्रकृति आपको कठिन परिस्थितियों में ज्ञान देती है।",
      "आप एक ऐसे रिश्ते की चाहत रखते हैं जो सार्थक लगे।",
      "वर्तमान में रहने का अभ्यास करें।",
      "आपका आदर्श साथी आपकी गहराई से मेल खाता हो।",
    ],
  },
  adaptive: {
    en: [
      "You are beautifully balanced — you bring flexibility and openness to every situation.",
      "You connect with many different kinds of people — a rare gift.",
      "In marriage, your adaptability will be your greatest strength.",
      "Be mindful of not losing your own voice while accommodating everyone.",
      "Your journey is to discover what you truly want — and commit to it fully.",
    ],
    hi: [
      "आप सुंदर रूप से संतुलित हैं — आप हर स्थिति में लचीलापन लाते हैं।",
      "आप कई तरह के लोगों से जुड़ सकते हैं — एक दुर्लभ उपहार।",
      "विवाह में आपका अनुकूलन आपकी सबसे बड़ी ताकत होगी।",
      "सभी को समायोजित करने में अपनी आवाज न खोएं।",
      "आपकी यात्रा यह खोजने की है कि आप वास्तव में क्या चाहते हैं।",
    ],
  },
};
