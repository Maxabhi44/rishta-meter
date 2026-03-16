export const categories = [
  { en: "Attachment Style", hi: "लगाव शैली", icon: "🔗" },
  { en: "Conflict Resolution", hi: "संघर्ष समाधान", icon: "⚔️" },
  { en: "Family & Boundaries", hi: "परिवार और सीमाएं", icon: "🏠" },
  { en: "Financial Psychology", hi: "वित्तीय मनोविज्ञान", icon: "💰" },
  { en: "Intimacy & Connection", hi: "अंतरंगता और जुड़ाव", icon: "💞" },
  { en: "Religion & Culture", hi: "धर्म और संस्कृति", icon: "🛕" },
  { en: "Life Vision & Ambition", hi: "जीवन दृष्टि और महत्वाकांक्षा", icon: "🎯" },
  { en: "Communication & Trust", hi: "संवाद और विश्वास", icon: "💬" }
]

export const questions = [

  // ─── CATEGORY 0: ATTACHMENT STYLE ───────────────────────────────
  {
    cat: 0, gender: "all", region: "all",
    en: "When your partner doesn't reply to your messages for a few hours, your first instinct is:",
    hi: "जब आपका साथी कुछ घंटों तक आपके संदेशों का जवाब नहीं देता, तो आपकी पहली प्रवृत्ति है:",
    opts: [
      { en: "Trust they're busy and wait calmly", hi: "विश्वास करना कि वे व्यस्त हैं और शांति से प्रतीक्षा करना", tag: "secure" },
      { en: "Feel a little anxious and check again", hi: "थोड़ा चिंतित महसूस करना और दोबारा चेक करना", tag: "anxious" },
      { en: "Feel relieved — you needed space too", hi: "राहत महसूस करना — आपको भी स्थान की जरूरत थी", tag: "avoidant" },
      { en: "Spiral into worst-case scenarios", hi: "सबसे बुरे परिणामों की कल्पना में खो जाना", tag: "anxious_high" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "When you are emotionally hurt, you typically:",
    hi: "जब आप भावनात्मक रूप से आहत होते हैं, तो आप सामान्यतः:",
    opts: [
      { en: "Talk about it openly with your partner", hi: "अपने साथी से खुलकर बात करते हैं", tag: "secure" },
      { en: "Withdraw and process alone first", hi: "पीछे हट जाते हैं और पहले अकेले सोचते हैं", tag: "avoidant" },
      { en: "Need constant reassurance from partner", hi: "साथी से लगातार आश्वासन चाहते हैं", tag: "anxious" },
      { en: "Shut down completely and go silent", hi: "पूरी तरह बंद हो जाते हैं और चुप हो जाते हैं", tag: "fearful" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "How comfortable are you depending on a partner emotionally?",
    hi: "आप भावनात्मक रूप से साथी पर निर्भर होने में कितने सहज हैं?",
    opts: [
      { en: "Very comfortable — that's what partners are for", hi: "बहुत सहज — इसीलिए तो साथी होते हैं", tag: "secure" },
      { en: "Comfortable but I maintain independence too", hi: "सहज हूँ लेकिन स्वतंत्रता भी बनाए रखता हूँ", tag: "secure" },
      { en: "Uncomfortable — I prefer handling things alone", hi: "असहज — मैं चीजें अकेले संभालना पसंद करता हूँ", tag: "avoidant" },
      { en: "I want to depend but fear being a burden", hi: "निर्भर होना चाहता हूँ लेकिन बोझ बनने से डरता हूँ", tag: "anxious" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "When things are going really well in your relationship, you:",
    hi: "जब आपके रिश्ते में सब बहुत अच्छा चल रहा हो, तो आप:",
    opts: [
      { en: "Feel happy and enjoy it fully", hi: "खुश महसूस करते हैं और इसे पूरी तरह enjoy करते हैं", tag: "secure" },
      { en: "Wait for something to go wrong", hi: "कुछ गलत होने का इंतजार करते हैं", tag: "anxious" },
      { en: "Feel it won't last and stay guarded", hi: "लगता है यह टिकेगा नहीं और सतर्क रहते हैं", tag: "fearful" },
      { en: "Start needing more space than usual", hi: "सामान्य से अधिक स्थान की आवश्यकता महसूस करते हैं", tag: "avoidant" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "Your partner is going through a tough time. You naturally want to:",
    hi: "आपका साथी मुश्किल दौर से गुजर रहा है। आप स्वाभाविक रूप से:",
    opts: [
      { en: "Be present and offer support without being asked", hi: "बिना पूछे उपस्थित रहना और समर्थन देना", tag: "secure" },
      { en: "Help but worry if you're doing enough", hi: "मदद करना लेकिन चिंता करना कि काफी है या नहीं", tag: "anxious" },
      { en: "Give them space to figure it out themselves", hi: "उन्हें खुद सुलझाने का स्थान देना", tag: "avoidant" },
      { en: "Feel helpless and pull away slightly", hi: "असहाय महसूस करना और थोड़ा दूर हो जाना", tag: "fearful" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "After a serious fight with your partner, you usually:",
    hi: "अपने साथी के साथ गंभीर झगड़े के बाद, आप सामान्यतः:",
    opts: [
      { en: "Reach out to resolve it when calm", hi: "शांत होने पर इसे सुलझाने के लिए संपर्क करते हैं", tag: "secure" },
      { en: "Keep replaying the argument in your head", hi: "बहस को बार-बार मन में दोहराते रहते हैं", tag: "anxious" },
      { en: "Need days of space before reconnecting", hi: "दोबारा जुड़ने से पहले कई दिनों का स्थान चाहिए", tag: "avoidant" },
      { en: "Fear the relationship is over", hi: "डरते हैं कि रिश्ता खत्म हो गया", tag: "fearful" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "How do you feel about your partner having close friends you don't know well?",
    hi: "आपके साथी के ऐसे करीबी दोस्त होने के बारे में आप कैसा महसूस करते हैं जिन्हें आप अच्छी तरह नहीं जानते?",
    opts: [
      { en: "Completely fine — everyone needs their own friendships", hi: "बिल्कुल ठीक है — सबको अपनी दोस्ती चाहिए", tag: "secure" },
      { en: "Fine but I'd like to meet them eventually", hi: "ठीक है लेकिन मैं उन्हें कभी मिलना चाहूँगा", tag: "secure" },
      { en: "A little uneasy — I like knowing everyone in their life", hi: "थोड़ा बेचैन — मुझे उनके जीवन के सभी लोगों को जानना पसंद है", tag: "anxious" },
      { en: "It bothers me more than I'd like to admit", hi: "यह मुझे उससे ज्यादा परेशान करता है जितना मैं मानना चाहूँगा", tag: "anxious_high" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "Deep down, your biggest fear in a committed relationship is:",
    hi: "गहराई में, एक प्रतिबद्ध रिश्ते में आपका सबसे बड़ा डर है:",
    opts: [
      { en: "Losing my sense of self", hi: "अपनी पहचान खो देना", tag: "avoidant" },
      { en: "Being abandoned or left", hi: "छोड़ दिया जाना या अकेला छूट जाना", tag: "anxious" },
      { en: "Being truly known and then rejected", hi: "पूरी तरह जाना जाना और फिर अस्वीकार किया जाना", tag: "fearful" },
      { en: "Honestly, I don't carry major relationship fears", hi: "सच कहूँ तो, मुझे कोई बड़ा रिश्ते का डर नहीं है", tag: "secure" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "When your partner wants more closeness than you feel like giving right now, you:",
    hi: "जब आपका साथी उससे अधिक निकटता चाहता है जितनी आप अभी देना चाहते हैं, तो आप:",
    opts: [
      { en: "Communicate your need for space kindly", hi: "अपनी जरूरत को विनम्रता से बताते हैं", tag: "secure" },
      { en: "Push through and give what they need", hi: "आगे बढ़ते हैं और जो चाहिए वो देते हैं", tag: "anxious" },
      { en: "Feel suffocated and pull back sharply", hi: "घुटन महसूस करते हैं और तेजी से पीछे हटते हैं", tag: "avoidant" },
      { en: "Feel guilty but still need the space", hi: "दोषी महसूस करते हैं लेकिन फिर भी स्थान चाहिए", tag: "fearful" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "How quickly do you typically feel comfortable being fully yourself with a partner?",
    hi: "आप साथी के साथ पूरी तरह खुद होने में कितनी जल्दी सहज महसूस करते हैं?",
    opts: [
      { en: "Fairly quickly — authenticity matters more than image", hi: "काफी जल्दी — छवि से ज्यादा प्रामाणिकता मायने रखती है", tag: "secure" },
      { en: "Takes time — I need to trust first", hi: "समय लगता है — पहले भरोसा करना होता है", tag: "avoidant" },
      { en: "I'm always slightly performing, even in love", hi: "मैं हमेशा थोड़ा दिखावा करता हूँ, प्यार में भी", tag: "fearful" },
      { en: "I open up fast then panic I shared too much", hi: "मैं जल्दी खुल जाता हूँ फिर घबराता हूँ कि बहुत शेयर कर दिया", tag: "anxious" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "Your partner cancels plans last minute due to work. You feel:",
    hi: "आपका साथी काम के कारण आखिरी समय में योजना रद्द करता है। आप महसूस करते हैं:",
    opts: [
      { en: "Disappointed but understanding — it happens", hi: "निराश लेकिन समझदार — ऐसा होता है", tag: "secure" },
      { en: "Hurt and wonder if you're a priority", hi: "आहत और सोचते हैं कि क्या आप प्राथमिकता हैं", tag: "anxious" },
      { en: "Honestly a little relieved", hi: "सच में थोड़ा राहत महसूस करते हैं", tag: "avoidant" },
      { en: "Upset but won't say anything to avoid conflict", hi: "परेशान लेकिन संघर्ष से बचने के लिए कुछ नहीं कहेंगे", tag: "fearful" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "When you imagine your ideal partner, the most important quality is:",
    hi: "जब आप अपने आदर्श साथी की कल्पना करते हैं, सबसे महत्वपूर्ण गुण है:",
    opts: [
      { en: "Emotional availability and consistency", hi: "भावनात्मक उपलब्धता और निरंतरता", tag: "secure" },
      { en: "Giving me space and respecting independence", hi: "मुझे स्थान देना और स्वतंत्रता का सम्मान करना", tag: "avoidant" },
      { en: "Making me feel chosen and prioritized daily", hi: "मुझे रोज चुना हुआ और प्राथमिक महसूस कराना", tag: "anxious" },
      { en: "Patience with my emotional walls", hi: "मेरी भावनात्मक दीवारों के साथ धैर्य", tag: "fearful" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "In your past relationships, the most common pattern has been:",
    hi: "आपके पिछले रिश्तों में सबसे आम पैटर्न रहा है:",
    opts: [
      { en: "Healthy give and take with occasional friction", hi: "कभी-कभी घर्षण के साथ स्वस्थ लेन-देन", tag: "secure" },
      { en: "Getting too attached and losing yourself", hi: "बहुत अधिक जुड़ जाना और खुद को खो देना", tag: "anxious" },
      { en: "Pulling away when things get too close", hi: "जब बहुत करीब हो जाए तो दूर हो जाना", tag: "avoidant" },
      { en: "Push-pull cycles — intense then distant", hi: "खींचने-धकेलने के चक्र — गहन फिर दूर", tag: "fearful" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "If your partner says 'I need some time alone tonight', you:",
    hi: "अगर आपका साथी कहे 'मुझे आज रात कुछ समय अकेला चाहिए', आप:",
    opts: [
      { en: "Respect it completely — everyone needs alone time", hi: "इसका पूरी तरह सम्मान करते हैं — सबको अकेला समय चाहिए", tag: "secure" },
      { en: "Wonder if you did something wrong", hi: "सोचते हैं कि कहीं आपने कुछ गलत तो नहीं किया", tag: "anxious" },
      { en: "Feel relieved and make your own plans", hi: "राहत महसूस करते हैं और अपनी योजना बनाते हैं", tag: "avoidant" },
      { en: "Try to check in 'just once' to make sure things are okay", hi: "'बस एक बार' यह सुनिश्चित करने के लिए check करते हैं", tag: "anxious_high" }
    ]
  },
  {
    cat: 0, gender: "all", region: "all",
    en: "When you think about long-term commitment, you honestly feel:",
    hi: "जब आप दीर्घकालिक प्रतिबद्धता के बारे में सोचते हैं, तो आप सच में महसूस करते हैं:",
    opts: [
      { en: "Excited and ready — it's what I want", hi: "उत्साहित और तैयार — यही मैं चाहता हूँ", tag: "secure" },
      { en: "Hopeful but scared of being hurt", hi: "आशावान लेकिन आहत होने से डरा हुआ", tag: "anxious" },
      { en: "A quiet resistance I can't fully explain", hi: "एक शांत प्रतिरोध जिसे मैं पूरी तरह समझा नहीं सकता", tag: "avoidant" },
      { en: "Both deeply wanting it and fearing it equally", hi: "इसे गहराई से चाहना और उतना ही डरना", tag: "fearful" }
    ]
  },

  // ─── CATEGORY 1: CONFLICT RESOLUTION ───────────────────────────
  {
    cat: 1, gender: "all", region: "all",
    en: "During a heated argument, you are most likely to:",
    hi: "तीखी बहस के दौरान, आप सबसे अधिक संभावना:",
    opts: [
      { en: "Stay calm and focus on resolving the issue", hi: "शांत रहना और मुद्दे को सुलझाने पर ध्यान देना", tag: "collaborative" },
      { en: "Raise your voice to make your point heard", hi: "अपनी बात सुनाने के लिए आवाज उठाना", tag: "aggressive" },
      { en: "Shut down and go completely silent", hi: "बंद हो जाना और पूरी तरह चुप हो जाना", tag: "stonewalling" },
      { en: "Say sorry quickly just to end the tension", hi: "तनाव खत्म करने के लिए जल्दी से माफी माँगना", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "After a conflict is 'resolved', you:",
    hi: "जब कोई संघर्ष 'सुलझ जाता है', तो आप:",
    opts: [
      { en: "Let it go completely and move forward", hi: "इसे पूरी तरह छोड़ देते हैं और आगे बढ़ते हैं", tag: "collaborative" },
      { en: "Say it's fine but still feel the sting", hi: "कहते हैं ठीक है लेकिन अभी भी चुभन महसूस होती है", tag: "stonewalling" },
      { en: "Revisit it to make sure it was truly resolved", hi: "दोबारा देखते हैं कि क्या यह सच में सुलझा", tag: "anxious" },
      { en: "Bring it up again in future arguments", hi: "भविष्य की बहसों में इसे फिर से उठाते हैं", tag: "resentment" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "What do you believe is the healthiest way to handle disagreements?",
    hi: "आपके अनुसार असहमति को संभालने का सबसे स्वस्थ तरीका क्या है?",
    opts: [
      { en: "Talk it out calmly as soon as possible", hi: "जितनी जल्दी हो सके शांति से बात करना", tag: "collaborative" },
      { en: "Take time to cool down, then discuss", hi: "ठंडा होने का समय लेना, फिर चर्चा करना", tag: "regulated" },
      { en: "Agree to disagree and avoid the topic", hi: "असहमत रहने पर सहमत होना और विषय से बचना", tag: "conflict_avoidant" },
      { en: "Fight it out until someone wins", hi: "तब तक लड़ना जब तक कोई जीत न जाए", tag: "aggressive" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "Your partner says something that genuinely hurts you. You:",
    hi: "आपका साथी कुछ ऐसा कहता है जो आपको सच में आहत करता है। आप:",
    opts: [
      { en: "Tell them calmly how it made you feel", hi: "उन्हें शांति से बताते हैं कि आपको कैसा लगा", tag: "collaborative" },
      { en: "Go quiet and hope they notice", hi: "चुप हो जाते हैं और उम्मीद करते हैं कि वे नोटिस करें", tag: "stonewalling" },
      { en: "Say something hurtful back", hi: "बदले में कुछ आहत करने वाला कहते हैं", tag: "aggressive" },
      { en: "Pretend it didn't hurt to avoid drama", hi: "नाटक से बचने के लिए दिखावा करते हैं कि चोट नहीं लगी", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "When you and your partner want completely different things, you believe:",
    hi: "जब आप और आपका साथी पूरी तरह अलग चीजें चाहते हैं, तो आपका विश्वास है:",
    opts: [
      { en: "Compromise is always possible with effort", hi: "प्रयास से समझौता हमेशा संभव है", tag: "collaborative" },
      { en: "One person must sacrifice for the other", hi: "एक व्यक्ति को दूसरे के लिए बलिदान करना होगा", tag: "resentment" },
      { en: "It depends — some things are non-negotiable", hi: "यह निर्भर करता है — कुछ चीजें अपरिवर्तनीय हैं", tag: "regulated" },
      { en: "Avoiding the conflict is better than forcing resolution", hi: "जबरदस्ती सुलझाने से बेहतर है संघर्ष से बचना", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "Do you apologize easily when you are wrong?",
    hi: "क्या आप गलत होने पर आसानी से माफी माँगते हैं?",
    opts: [
      { en: "Yes — owning mistakes feels important to me", hi: "हाँ — गलतियाँ स्वीकार करना मुझे महत्वपूर्ण लगता है", tag: "collaborative" },
      { en: "It's hard but I do it when necessary", hi: "यह कठिन है लेकिन जरूरी होने पर करता हूँ", tag: "regulated" },
      { en: "I struggle — apologizing feels like losing", hi: "मुझे संघर्ष होता है — माफी माँगना हारने जैसा लगता है", tag: "aggressive" },
      { en: "I apologize even when it's not my fault to restore peace", hi: "शांति बहाल करने के लिए तब भी माफी माँगता हूँ जब गलती मेरी नहीं", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "When tensions rise, how long does it typically take you to calm down?",
    hi: "जब तनाव बढ़ता है, तो आपको शांत होने में सामान्यतः कितना समय लगता है?",
    opts: [
      { en: "Minutes — I can self-regulate quickly", hi: "मिनट — मैं जल्दी खुद को नियंत्रित कर सकता हूँ", tag: "regulated" },
      { en: "An hour or two of space", hi: "एक-दो घंटे का स्थान", tag: "collaborative" },
      { en: "A full day — I need significant time", hi: "पूरा दिन — मुझे काफी समय चाहिए", tag: "stonewalling" },
      { en: "I don't really calm down — I suppress it", hi: "मैं सच में शांत नहीं होता — मैं इसे दबा देता हूँ", tag: "resentment" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "In conflicts, you tend to focus on:",
    hi: "संघर्षों में, आप आमतौर पर ध्यान देते हैं:",
    opts: [
      { en: "Understanding both perspectives equally", hi: "दोनों दृष्टिकोणों को समान रूप से समझने पर", tag: "collaborative" },
      { en: "Being heard and validated", hi: "सुने और मान्य किए जाने पर", tag: "anxious" },
      { en: "Winning the argument", hi: "बहस जीतने पर", tag: "aggressive" },
      { en: "Ending it as fast as possible", hi: "इसे जल्द से जल्द खत्म करने पर", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "Your partner brings up a recurring issue you thought was resolved. You:",
    hi: "आपका साथी एक ऐसा मुद्दा उठाता है जो आपको लगता था सुलझ गया था। आप:",
    opts: [
      { en: "Listen — maybe it wasn't fully resolved for them", hi: "सुनते हैं — शायद उनके लिए पूरी तरह नहीं सुलझा था", tag: "collaborative" },
      { en: "Feel frustrated that it's coming up again", hi: "निराश महसूस करते हैं कि यह फिर से आ रहा है", tag: "resentment" },
      { en: "Shut down — you can't do this again", hi: "बंद हो जाते हैं — आप यह फिर नहीं कर सकते", tag: "stonewalling" },
      { en: "Apologize immediately to avoid escalation", hi: "बढ़ने से बचने के लिए तुरंत माफी माँगते हैं", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "How do you feel about couples who 'never fight'?",
    hi: "उन जोड़ों के बारे में आप कैसा महसूस करते हैं जो 'कभी नहीं लड़ते'?",
    opts: [
      { en: "Healthy — they've mastered communication", hi: "स्वस्थ — उन्होंने संवाद में महारत पाई है", tag: "collaborative" },
      { en: "Suspicious — conflict is natural and needed", hi: "संदिग्ध — संघर्ष प्राकृतिक और जरूरी है", tag: "regulated" },
      { en: "Goals — I want a peaceful relationship", hi: "लक्ष्य — मैं एक शांतिपूर्ण रिश्ता चाहता हूँ", tag: "conflict_avoidant" },
      { en: "Unrealistic — they're probably suppressing things", hi: "अवास्तविक — वे शायद चीजें दबा रहे हैं", tag: "regulated" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "When you are clearly in the wrong during a fight, you:",
    hi: "जब झगड़े में आप स्पष्ट रूप से गलत हों, तो आप:",
    opts: [
      { en: "Admit it immediately and apologize sincerely", hi: "तुरंत स्वीकार करते हैं और सच्चे दिल से माफी माँगते हैं", tag: "collaborative" },
      { en: "Admit it but struggle to say sorry out loud", hi: "स्वीकार करते हैं लेकिन जोर से माफी कहने में संघर्ष होता है", tag: "regulated" },
      { en: "Deflect by bringing up their past mistakes", hi: "उनकी पिछली गलतियाँ उठाकर बात बदलते हैं", tag: "aggressive" },
      { en: "Go very quiet and hope it passes", hi: "बहुत चुप हो जाते हैं और उम्मीद करते हैं कि बात टल जाए", tag: "stonewalling" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "Conflict in a relationship is:",
    hi: "रिश्ते में संघर्ष है:",
    opts: [
      { en: "Normal and can strengthen the bond if handled well", hi: "सामान्य और अच्छे से संभाला जाए तो बंधन मजबूत कर सकता है", tag: "collaborative" },
      { en: "A sign that something is fundamentally wrong", hi: "एक संकेत कि कुछ मूलभूत रूप से गलत है", tag: "anxious" },
      { en: "Unavoidable but I wish it didn't exist", hi: "अपरिहार्य लेकिन काश यह न होता", tag: "conflict_avoidant" },
      { en: "An opportunity to establish who's in charge", hi: "यह स्थापित करने का अवसर कि कौन नियंत्रण में है", tag: "aggressive" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "When your partner is angry at you unfairly, you:",
    hi: "जब आपका साथी बिना कारण आप पर गुस्सा हो, तो आप:",
    opts: [
      { en: "Calmly clarify your perspective when they're ready", hi: "जब वे तैयार हों शांति से अपना दृष्टिकोण स्पष्ट करते हैं", tag: "regulated" },
      { en: "Apologize anyway to restore peace", hi: "शांति बहाल करने के लिए वैसे भी माफी माँगते हैं", tag: "conflict_avoidant" },
      { en: "Get defensive and argue back immediately", hi: "तुरंत रक्षात्मक हो जाते हैं और पलटकर बहस करते हैं", tag: "aggressive" },
      { en: "Shut down and give the silent treatment", hi: "बंद हो जाते हैं और मौन का व्यवहार करते हैं", tag: "stonewalling" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "How do you handle it when your partner says 'forget it, it doesn't matter'?",
    hi: "जब आपका साथी कहे 'छोड़ो, कोई बात नहीं' तो आप कैसे संभालते हैं?",
    opts: [
      { en: "Gently check in — it clearly does matter to them", hi: "धीरे से जाँचते हैं — यह स्पष्ट रूप से उनके लिए मायने रखता है", tag: "collaborative" },
      { en: "Take it at face value and move on", hi: "सच मानते हैं और आगे बढ़ते हैं", tag: "avoidant" },
      { en: "Feel relieved the conflict is avoided", hi: "राहत महसूस करते हैं कि संघर्ष टल गया", tag: "conflict_avoidant" },
      { en: "Press harder to resolve it now", hi: "अभी इसे सुलझाने के लिए और दबाव डालते हैं", tag: "anxious" }
    ]
  },
  {
    cat: 1, gender: "all", region: "all",
    en: "Your partner wants to involve a family elder to resolve your dispute. You feel:",
    hi: "आपका साथी विवाद सुलझाने के लिए एक बुजुर्ग परिवार के सदस्य को शामिल करना चाहता है। आप महसूस करते हैं:",
    opts: [
      { en: "Open to it if it genuinely helps", hi: "इसके लिए खुले हैं अगर यह सच में मदद करता है", tag: "collaborative" },
      { en: "Uncomfortable — our issues are private", hi: "असहज — हमारे मुद्दे निजी हैं", tag: "regulated" },
      { en: "Fine — elders have wisdom we lack", hi: "ठीक है — बुजुर्गों के पास ज्ञान है जो हमारे पास नहीं", tag: "traditional" },
      { en: "Embarrassed and resistant", hi: "शर्मिंदा और प्रतिरोधी", tag: "avoidant" }
    ]
  },

  // ─── CATEGORY 2: FAMILY & BOUNDARIES ──────────────────────────
  {
    cat: 2, gender: "all", region: "all",
    en: "After marriage, your ideal living situation is:",
    hi: "विवाह के बाद, आपकी आदर्श रहने की स्थिति है:",
    opts: [
      { en: "Nuclear family — just us and our children", hi: "एकल परिवार — बस हम और हमारे बच्चे", tag: "nuclear" },
      { en: "Joint family — living with parents", hi: "संयुक्त परिवार — माता-पिता के साथ रहना", tag: "joint" },
      { en: "Close but separate — nearby but independent", hi: "करीब लेकिन अलग — पास लेकिन स्वतंत्र", tag: "balanced_family" },
      { en: "Whatever works for both of us", hi: "जो हम दोनों के लिए काम करे", tag: "flexible" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "Your mother-in-law frequently gives unsolicited advice about your home. You:",
    hi: "आपकी सास अक्सर आपके घर के बारे में बिना माँगी सलाह देती हैं। आप:",
    opts: [
      { en: "Listen respectfully but do what you think is right", hi: "सम्मान से सुनते हैं लेकिन जो सही लगे वो करते हैं", tag: "balanced_family" },
      { en: "Follow her advice — she has more experience", hi: "उनकी सलाह मानते हैं — उनके पास अधिक अनुभव है", tag: "joint" },
      { en: "Politely but firmly set a boundary", hi: "विनम्रता से लेकिन दृढ़ता से सीमा तय करते हैं", tag: "nuclear" },
      { en: "Avoid the situation and hope it resolves itself", hi: "स्थिति से बचते हैं और उम्मीद करते हैं यह खुद सुलझ जाए", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "How much should parents be involved in major life decisions after marriage?",
    hi: "विवाह के बाद प्रमुख जीवन निर्णयों में माता-पिता को कितना शामिल होना चाहिए?",
    opts: [
      { en: "Informed but the couple decides", hi: "सूचित लेकिन जोड़ा ही फैसला करे", tag: "nuclear" },
      { en: "Actively consulted — family wisdom matters", hi: "सक्रिय रूप से परामर्श — पारिवारिक ज्ञान मायने रखता है", tag: "joint" },
      { en: "Minimally — it's our life", hi: "न्यूनतम — यह हमारा जीवन है", tag: "nuclear" },
      { en: "Depends on the decision", hi: "निर्णय पर निर्भर करता है", tag: "balanced_family" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "Your spouse and your parent have a serious disagreement. You:",
    hi: "आपके जीवनसाथी और आपके माता-पिता के बीच गंभीर असहमति है। आप:",
    opts: [
      { en: "Try to mediate and understand both sides", hi: "मध्यस्थता करने और दोनों पक्षों को समझने की कोशिश करते हैं", tag: "balanced_family" },
      { en: "Support your spouse — they're your primary family now", hi: "अपने जीवनसाथी का समर्थन करते हैं — वे अब आपका प्राथमिक परिवार हैं", tag: "nuclear" },
      { en: "Support your parent — they deserve respect", hi: "अपने माता-पिता का समर्थन करते हैं — वे सम्मान के पात्र हैं", tag: "joint" },
      { en: "Stay out of it and hope it resolves", hi: "इससे दूर रहते हैं और उम्मीद करते हैं यह सुलझ जाए", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "Financial support for aging parents after marriage:",
    hi: "विवाह के बाद बुजुर्ग माता-पिता के लिए वित्तीय सहायता:",
    opts: [
      { en: "Both partners contribute willingly", hi: "दोनों साथी स्वेच्छा से योगदान करते हैं", tag: "joint" },
      { en: "Each person supports their own parents", hi: "हर व्यक्ति अपने माता-पिता का समर्थन करता है", tag: "balanced_family" },
      { en: "Discussed and decided as a couple", hi: "जोड़े के रूप में चर्चा करके तय किया जाता है", tag: "nuclear" },
      { en: "Should not be expected — everyone is responsible for themselves", hi: "उम्मीद नहीं होनी चाहिए — हर कोई खुद के लिए जिम्मेदार है", tag: "independent" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "How often is it acceptable for in-laws to visit your home?",
    hi: "ससुराल वालों का आपके घर आना कितनी बार स्वीकार्य है?",
    opts: [
      { en: "Anytime — it's their family too", hi: "कभी भी — यह उनका परिवार भी है", tag: "joint" },
      { en: "Regularly but with some notice", hi: "नियमित रूप से लेकिन कुछ सूचना के साथ", tag: "balanced_family" },
      { en: "Occasionally — festivals and special occasions", hi: "कभी-कभी — त्योहार और खास मौके", tag: "nuclear" },
      { en: "Rarely — our home is our private space", hi: "शायद ही — हमारा घर हमारी निजी जगह है", tag: "independent" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "Your parent criticizes your partner in front of you. You:",
    hi: "आपके माता-पिता आपके सामने आपके साथी की आलोचना करते हैं। आप:",
    opts: [
      { en: "Defend your partner clearly but respectfully", hi: "स्पष्ट रूप से लेकिन सम्मान से अपने साथी का बचाव करते हैं", tag: "nuclear" },
      { en: "Stay quiet to avoid family conflict", hi: "पारिवारिक संघर्ष से बचने के लिए चुप रहते हैं", tag: "joint" },
      { en: "Tell your parent privately later", hi: "बाद में निजी तौर पर अपने माता-पिता को बताते हैं", tag: "balanced_family" },
      { en: "Agree with them if they have a point", hi: "अगर उनकी बात में दम है तो सहमत हो जाते हैं", tag: "joint" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "In your marriage, household decisions should be made by:",
    hi: "आपके विवाह में, घरेलू निर्णय किसे लेने चाहिए:",
    opts: [
      { en: "Both partners equally", hi: "दोनों साथी समान रूप से", tag: "egalitarian" },
      { en: "Whoever has more experience in that area", hi: "जिसे उस क्षेत्र में अधिक अनुभव हो", tag: "balanced_family" },
      { en: "The husband as the head of household", hi: "पति जैसे घर के मुखिया", tag: "traditional" },
      { en: "The one who contributes more financially", hi: "जो आर्थिक रूप से अधिक योगदान करता है", tag: "independent" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "How do you feel about keeping family conflicts private vs sharing with relatives?",
    hi: "पारिवारिक संघर्षों को निजी रखने बनाम रिश्तेदारों से साझा करने के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "Always keep it between us — no outsiders", hi: "हमेशा हमारे बीच रखें — कोई बाहरी नहीं", tag: "nuclear" },
      { en: "Close family can be involved for guidance", hi: "करीबी परिवार को मार्गदर्शन के लिए शामिल किया जा सकता है", tag: "joint" },
      { en: "Depends on severity of the issue", hi: "मुद्दे की गंभीरता पर निर्भर करता है", tag: "balanced_family" },
      { en: "I tend to vent to family — it's natural", hi: "मैं परिवार से बाहर निकालता हूँ — यह स्वाभाविक है", tag: "joint" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "If your partner's sibling constantly borrows money without repaying, you:",
    hi: "अगर आपके साथी का भाई-बहन लगातार बिना चुकाए पैसे उधार लेते हैं, तो आप:",
    opts: [
      { en: "Discuss it with your partner and set limits together", hi: "अपने साथी से चर्चा करते हैं और मिलकर सीमाएं तय करते हैं", tag: "nuclear" },
      { en: "Accept it — family helps family", hi: "स्वीकार करते हैं — परिवार परिवार की मदद करता है", tag: "joint" },
      { en: "Bring it up directly with the sibling", hi: "सीधे भाई-बहन से बात करते हैं", tag: "independent" },
      { en: "Silently resent it but say nothing", hi: "चुपचाप नाराजगी रखते हैं लेकिन कुछ नहीं कहते", tag: "resentment" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "Your partner wants to take their parent on every vacation. You:",
    hi: "आपका साथी हर छुट्टी पर अपने माता-पिता को ले जाना चाहता है। आप:",
    opts: [
      { en: "Discuss alternating — some family trips, some couple trips", hi: "बदल-बदलकर चर्चा करते हैं — कुछ पारिवारिक यात्राएं, कुछ जोड़े की", tag: "balanced_family" },
      { en: "Go along — the more the merrier", hi: "साथ जाते हैं — जितने अधिक उतना अच्छा", tag: "joint" },
      { en: "Feel upset — couple time matters", hi: "परेशान महसूस करते हैं — जोड़े का समय मायने रखता है", tag: "nuclear" },
      { en: "Not say anything but feel resentful", hi: "कुछ नहीं कहते लेकिन नाराजगी महसूस होती है", tag: "resentment" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "What does 'family first' mean to you in the context of marriage?",
    hi: "विवाह के संदर्भ में 'परिवार पहले' का क्या अर्थ है?",
    opts: [
      { en: "My spouse and children are my first family", hi: "मेरे जीवनसाथी और बच्चे मेरा पहला परिवार हैं", tag: "nuclear" },
      { en: "Both our families of origin deserve equal priority", hi: "हम दोनों के मूल परिवार समान प्राथमिकता के पात्र हैं", tag: "joint" },
      { en: "The family we build together is primary", hi: "हम मिलकर जो परिवार बनाते हैं वह प्राथमिक है", tag: "balanced_family" },
      { en: "Individual needs come before family obligations", hi: "व्यक्तिगत जरूरतें पारिवारिक दायित्वों से पहले आती हैं", tag: "independent" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "How do you feel about your partner maintaining a very close bond with their opposite-gender sibling?",
    hi: "आपके साथी का विपरीत लिंग के भाई-बहन के साथ बहुत करीबी संबंध बनाए रखने के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "Completely supportive — siblings are family", hi: "पूरी तरह सहयोगी — भाई-बहन परिवार हैं", tag: "secure" },
      { en: "Fine as long as my relationship isn't affected", hi: "ठीक है जब तक मेरा रिश्ता प्रभावित न हो", tag: "balanced_family" },
      { en: "Slightly uncomfortable but would work through it", hi: "थोड़ा असहज लेकिन इस पर काम करूँगा", tag: "anxious" },
      { en: "It would bother me more than I'd like", hi: "यह मुझे उससे अधिक परेशान करेगा जितना मैं चाहूँगा", tag: "anxious_high" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "Your partner wants to send significant money monthly to their parents. You:",
    hi: "आपका साथी अपने माता-पिता को मासिक रूप से काफी पैसे भेजना चाहता है। आप:",
    opts: [
      { en: "Support it fully — parents gave everything", hi: "पूरी तरह समर्थन करते हैं — माता-पिता ने सब कुछ दिया", tag: "joint" },
      { en: "Support within agreed limits as a couple", hi: "जोड़े के रूप में तय सीमाओं के भीतर समर्थन करते हैं", tag: "balanced_family" },
      { en: "Feel it should be discussed first", hi: "लगता है पहले चर्चा होनी चाहिए", tag: "nuclear" },
      { en: "Feel resentful if it affects our household budget", hi: "अगर इससे हमारा घरेलू बजट प्रभावित हो तो नाराज महसूस करते हैं", tag: "independent" }
    ]
  },
  {
    cat: 2, gender: "all", region: "all",
    en: "The phrase 'happy wife, happy life' or 'happy spouse, happy house' represents:",
    hi: "'खुश पत्नी, खुश जिंदगी' या 'खुश जीवनसाथी, खुश घर' वाक्यांश दर्शाता है:",
    opts: [
      { en: "A real truth — keeping each other happy matters most", hi: "एक सच्चाई — एक-दूसरे को खुश रखना सबसे ज्यादा मायने रखता है", tag: "collaborative" },
      { en: "Oversimplified — happiness is mutual work", hi: "अत्यधिक सरलीकृत — खुशी आपसी काम है", tag: "egalitarian" },
      { en: "A reminder that sacrifice is part of love", hi: "एक याद दिलाने वाली बात कि बलिदान प्यार का हिस्सा है", tag: "traditional" },
      { en: "A bit outdated — both individuals need fulfillment", hi: "थोड़ा पुराना — दोनों व्यक्तियों को पूर्णता चाहिए", tag: "independent" }
    ]
  },

  // ─── CATEGORY 3: FINANCIAL PSYCHOLOGY ─────────────────────────
  {
    cat: 3, gender: "all", region: "all",
    en: "How should a married couple manage their finances?",
    hi: "एक विवाहित जोड़े को अपना वित्त कैसे प्रबंधित करना चाहिए?",
    opts: [
      { en: "Full transparency — one joint account for everything", hi: "पूर्ण पारदर्शिता — सब कुछ के लिए एक संयुक्त खाता", tag: "transparent" },
      { en: "Joint account for shared expenses, personal accounts too", hi: "साझा खर्चों के लिए संयुक्त खाता, व्यक्तिगत खाते भी", tag: "balanced_finance" },
      { en: "Completely separate — split everything equally", hi: "पूरी तरह अलग — सब कुछ समान रूप से विभाजित", tag: "independent_finance" },
      { en: "Whoever earns more has final financial say", hi: "जो अधिक कमाता है उसके पास अंतिम वित्तीय निर्णय", tag: "traditional_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "Your partner makes a large purchase without telling you. You feel:",
    hi: "आपका साथी बिना बताए कोई बड़ी खरीदारी करता है। आप महसूस करते हैं:",
    opts: [
      { en: "Betrayed — financial transparency is non-negotiable", hi: "विश्वासघात — वित्तीय पारदर्शिता अपरिवर्तनीय है", tag: "transparent" },
      { en: "Surprised but okay — they earned it", hi: "हैरान लेकिन ठीक है — उन्होंने कमाया है", tag: "independent_finance" },
      { en: "Concerned about the budget impact", hi: "बजट पर प्रभाव को लेकर चिंतित", tag: "balanced_finance" },
      { en: "Fine if it's from their personal account", hi: "ठीक है अगर यह उनके व्यक्तिगत खाते से है", tag: "balanced_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "One partner earning significantly more than the other should mean:",
    hi: "एक साथी का दूसरे से काफी अधिक कमाने का मतलब होना चाहिए:",
    opts: [
      { en: "Nothing — money is shared equally regardless", hi: "कुछ नहीं — पैसा बराबर बाँटा जाता है चाहे कुछ भी हो", tag: "egalitarian" },
      { en: "The higher earner gets more financial autonomy", hi: "अधिक कमाने वाले को अधिक वित्तीय स्वायत्तता मिलती है", tag: "traditional_finance" },
      { en: "Contributions may differ but decisions are mutual", hi: "योगदान अलग हो सकते हैं लेकिन निर्णय आपसी हैं", tag: "balanced_finance" },
      { en: "The lower earner should feel grateful", hi: "कम कमाने वाले को आभारी महसूस करना चाहिए", tag: "traditional_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "Your relationship with money growing up was:",
    hi: "बड़े होते समय पैसे के साथ आपका रिश्ता था:",
    opts: [
      { en: "Stable and secure — financial safety was normal", hi: "स्थिर और सुरक्षित — वित्तीय सुरक्षा सामान्य थी", tag: "secure_money" },
      { en: "Tight — we had to be very careful", hi: "तंग — हमें बहुत सावधान रहना पड़ता था", tag: "scarcity" },
      { en: "Unpredictable — sometimes good, sometimes crisis", hi: "अप्रत्याशित — कभी अच्छा, कभी संकट", tag: "anxious_money" },
      { en: "Comfortable but money was rarely discussed", hi: "सुविधाजनक लेकिन पैसे पर शायद ही बात होती थी", tag: "avoidant_money" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "You discover your partner has significant debt they hadn't mentioned. You:",
    hi: "आप पाते हैं कि आपके साथी पर काफी कर्ज है जिसका उन्होंने उल्लेख नहीं किया था। आप:",
    opts: [
      { en: "Have a serious honest conversation about it together", hi: "इस पर मिलकर एक गंभीर ईमानदार बातचीत करते हैं", tag: "transparent" },
      { en: "Feel hurt by the secrecy more than the debt", hi: "कर्ज से ज्यादा गोपनीयता से आहत महसूस करते हैं", tag: "secure_money" },
      { en: "Make it clear this can never happen again", hi: "स्पष्ट करते हैं कि यह दोबारा नहीं हो सकता", tag: "anxious_money" },
      { en: "Seriously reconsider the relationship", hi: "रिश्ते पर गंभीरता से पुनर्विचार करते हैं", tag: "independent_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "When it comes to saving vs spending, you are:",
    hi: "बचत बनाम खर्च के मामले में, आप हैं:",
    opts: [
      { en: "A consistent saver — security first always", hi: "एक नियमित बचतकर्ता — सुरक्षा हमेशा पहले", tag: "secure_money" },
      { en: "Balanced — save for goals, spend on experiences", hi: "संतुलित — लक्ष्यों के लिए बचत, अनुभवों पर खर्च", tag: "balanced_finance" },
      { en: "A spender — life is for living now", hi: "एक खर्चीला — जिंदगी अभी जीने के लिए है", tag: "spender" },
      { en: "Inconsistent — depends on mood and situation", hi: "असंगत — मूड और स्थिति पर निर्भर", tag: "anxious_money" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "Should a stay-at-home spouse have equal financial say?",
    hi: "क्या घर पर रहने वाले जीवनसाथी को समान वित्तीय अधिकार होना चाहिए?",
    opts: [
      { en: "Absolutely — they contribute in other vital ways", hi: "बिल्कुल — वे अन्य महत्वपूर्ण तरीकों से योगदान करते हैं", tag: "egalitarian" },
      { en: "Yes but the earner's voice is slightly bigger", hi: "हाँ लेकिन कमाने वाले की आवाज थोड़ी बड़ी है", tag: "traditional_finance" },
      { en: "They should have personal spending money at least", hi: "उनके पास कम से कम व्यक्तिगत खर्च का पैसा होना चाहिए", tag: "balanced_finance" },
      { en: "Equal say requires equal contribution", hi: "समान अधिकार के लिए समान योगदान चाहिए", tag: "independent_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "How do you feel about taking loans for lifestyle upgrades (car, home renovation)?",
    hi: "जीवनशैली उन्नयन (कार, घर नवीकरण) के लिए ऋण लेने के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "Fine if manageable — leveraging is smart", hi: "ठीक है अगर प्रबंधनीय हो — लाभ उठाना समझदारी है", tag: "spender" },
      { en: "Only for assets that appreciate in value", hi: "केवल उन संपत्तियों के लिए जो मूल्य में बढ़ें", tag: "balanced_finance" },
      { en: "Avoid debt as much as possible", hi: "जितना हो सके कर्ज से बचें", tag: "secure_money" },
      { en: "Never — live within your means always", hi: "कभी नहीं — हमेशा अपने साधनों के भीतर जियें", tag: "scarcity" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "Who should manage day-to-day household finances?",
    hi: "दिन-प्रतिदिन के घरेलू वित्त का प्रबंधन कौन करे?",
    opts: [
      { en: "Whoever is better at it, regardless of gender", hi: "जो इसमें बेहतर हो, लिंग की परवाह किए बिना", tag: "egalitarian" },
      { en: "The husband — traditional responsibility", hi: "पति — पारंपरिक जिम्मेदारी", tag: "traditional_finance" },
      { en: "Both equally — full transparency always", hi: "दोनों समान रूप से — हमेशा पूर्ण पारदर्शिता", tag: "transparent" },
      { en: "Divide areas — one manages bills, other manages savings", hi: "क्षेत्र विभाजित करें — एक बिल संभाले, दूसरा बचत", tag: "balanced_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "Your partner wants to quit their job to pursue a passion project with no income initially. You:",
    hi: "आपका साथी शुरुआत में बिना आय के एक जुनूनी परियोजना पर काम करने के लिए नौकरी छोड़ना चाहता है। आप:",
    opts: [
      { en: "Support fully if we can financially manage it", hi: "पूरी तरह समर्थन करते हैं अगर हम वित्तीय रूप से प्रबंधित कर सकें", tag: "supportive" },
      { en: "Support with a clear time-bound plan", hi: "एक स्पष्ट समय-सीमित योजना के साथ समर्थन", tag: "balanced_finance" },
      { en: "Feel anxious about financial insecurity", hi: "वित्तीय असुरक्षा के बारे में चिंतित महसूस करते हैं", tag: "scarcity" },
      { en: "Strongly advise against it", hi: "इसके खिलाफ दृढ़ता से सलाह देते हैं", tag: "secure_money" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "Discussing money openly in a relationship is:",
    hi: "रिश्ते में खुलकर पैसे पर चर्चा करना है:",
    opts: [
      { en: "Essential — financial compatibility is real", hi: "जरूरी — वित्तीय अनुकूलता वास्तविक है", tag: "transparent" },
      { en: "Necessary but uncomfortable", hi: "जरूरी लेकिन असहज", tag: "anxious_money" },
      { en: "Something I avoid — money feels private", hi: "कुछ जिससे मैं बचता हूँ — पैसा निजी लगता है", tag: "avoidant_money" },
      { en: "Done only when there's a problem", hi: "केवल तभी किया जाए जब कोई समस्या हो", tag: "avoidant_money" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "Your long-term financial goal as a couple is:",
    hi: "एक जोड़े के रूप में आपका दीर्घकालिक वित्तीय लक्ष्य है:",
    opts: [
      { en: "Financial freedom — retire early together", hi: "वित्तीय स्वतंत्रता — साथ में जल्दी सेवानिवृत्ति", tag: "growth_finance" },
      { en: "Own a home and secure children's education", hi: "एक घर और बच्चों की शिक्षा सुरक्षित करना", tag: "secure_money" },
      { en: "Build wealth to support extended family", hi: "विस्तारित परिवार का समर्थन करने के लिए धन बनाना", tag: "joint" },
      { en: "Live comfortably without over-planning", hi: "अत्यधिक योजना के बिना आराम से जीना", tag: "balanced_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "If your family faces a financial crisis, your first instinct is:",
    hi: "अगर आपके परिवार को वित्तीय संकट का सामना करना पड़े, तो आपकी पहली प्रवृत्ति है:",
    opts: [
      { en: "Sit together and make a plan calmly", hi: "साथ बैठना और शांति से योजना बनाना", tag: "collaborative" },
      { en: "Panic and search for quick solutions", hi: "घबराना और त्वरित समाधान खोजना", tag: "anxious_money" },
      { en: "Ask family for help immediately", hi: "तुरंत परिवार से मदद माँगना", tag: "joint" },
      { en: "Take charge and handle it alone", hi: "जिम्मेदारी लेना और अकेले संभालना", tag: "independent_finance" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "What is your view on prenuptial agreements?",
    hi: "विवाह-पूर्व समझौतों के बारे में आपका क्या विचार है?",
    opts: [
      { en: "Practical and wise — protects both parties", hi: "व्यावहारिक और समझदार — दोनों पक्षों की रक्षा करता है", tag: "independent_finance" },
      { en: "Unromantic but understandable in some cases", hi: "अरोमांटिक लेकिन कुछ मामलों में समझ में आता है", tag: "balanced_finance" },
      { en: "An insult — marriage is built on trust not contracts", hi: "एक अपमान — विवाह विश्वास पर बनता है, अनुबंधों पर नहीं", tag: "traditional_finance" },
      { en: "Never thought about it seriously", hi: "इस पर कभी गंभीरता से नहीं सोचा", tag: "avoidant_money" }
    ]
  },
  {
    cat: 3, gender: "all", region: "all",
    en: "How much personal spending money should each partner have without accountability?",
    hi: "बिना हिसाब के प्रत्येक साथी के पास कितना व्यक्तिगत खर्च का पैसा होना चाहिए?",
    opts: [
      { en: "A fixed agreed-upon amount monthly", hi: "मासिक एक निश्चित सहमत राशि", tag: "balanced_finance" },
      { en: "Whatever they earn is theirs to spend", hi: "जो भी वे कमाएं वह उनका खर्च करने के लिए है", tag: "independent_finance" },
      { en: "Everything should be transparent and discussed", hi: "सब कुछ पारदर्शी और चर्चा किया जाना चाहिए", tag: "transparent" },
      { en: "Personal money is fine but within reason", hi: "व्यक्तिगत पैसा ठीक है लेकिन उचित सीमा में", tag: "egalitarian" }
    ]
  },

  // ─── CATEGORY 4: INTIMACY & CONNECTION ────────────────────────
  {
    cat: 4, gender: "all", region: "all",
    en: "In a long-term relationship, physical intimacy is:",
    hi: "दीर्घकालिक रिश्ते में, शारीरिक अंतरंगता है:",
    opts: [
      { en: "Deeply important — it keeps us connected", hi: "बहुत महत्वपूर्ण — यह हमें जोड़े रखती है", tag: "intimacy_high" },
      { en: "Important but not the most important thing", hi: "महत्वपूर्ण लेकिन सबसे महत्वपूर्ण नहीं", tag: "balanced_intimacy" },
      { en: "Something that naturally evolves and changes", hi: "कुछ जो स्वाभाविक रूप से विकसित और बदलता है", tag: "flexible_intimacy" },
      { en: "Less important than emotional connection", hi: "भावनात्मक जुड़ाव से कम महत्वपूर्ण", tag: "emotional_primary" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "You feel most loved and valued when your partner:",
    hi: "आप सबसे ज्यादा प्यार और मूल्यवान महसूस करते हैं जब आपका साथी:",
    opts: [
      { en: "Says 'I love you' and verbally appreciates you", hi: "कहता है 'मैं तुमसे प्यार करता हूँ' और मौखिक रूप से सराहना करता है", tag: "words" },
      { en: "Does things for you without being asked", hi: "बिना कहे आपके लिए काम करता है", tag: "acts" },
      { en: "Gives you full undivided attention", hi: "आपको पूरा अविभाजित ध्यान देता है", tag: "time" },
      { en: "Holds your hand, hugs you, stays physically close", hi: "हाथ थामता है, गले लगाता है, शारीरिक रूप से करीब रहता है", tag: "touch" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "How comfortable are you discussing intimate needs and desires openly?",
    hi: "आप अंतरंग जरूरतों और इच्छाओं पर खुलकर चर्चा करने में कितने सहज हैं?",
    opts: [
      { en: "Very comfortable — open communication is healthy", hi: "बहुत सहज — खुला संवाद स्वस्थ है", tag: "intimacy_high" },
      { en: "Somewhat — takes trust first", hi: "कुछ हद तक — पहले विश्वास चाहिए", tag: "balanced_intimacy" },
      { en: "Uncomfortable — it feels too exposing", hi: "असहज — यह बहुत उजागर करने वाला लगता है", tag: "avoidant_intimacy" },
      { en: "I prefer actions over words in this area", hi: "मैं इस क्षेत्र में शब्दों की बजाय क्रियाओं को पसंद करता हूँ", tag: "acts" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "When your partner is going through stress, you primarily offer:",
    hi: "जब आपका साथी तनाव से गुजर रहा हो, तो आप मुख्य रूप से प्रदान करते हैं:",
    opts: [
      { en: "Emotional presence — just listening and being there", hi: "भावनात्मक उपस्थिति — बस सुनना और वहाँ रहना", tag: "emotional_primary" },
      { en: "Practical solutions to fix the problem", hi: "समस्या हल करने के व्यावहारिक समाधान", tag: "acts" },
      { en: "Physical comfort — hugs, closeness", hi: "शारीरिक आराम — गले लगाना, करीब रहना", tag: "touch" },
      { en: "Space and independence to process", hi: "प्रक्रिया करने के लिए स्थान और स्वतंत्रता", tag: "avoidant_intimacy" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "In a marriage, emotional intimacy (deep honest sharing) is:",
    hi: "विवाह में, भावनात्मक अंतरंगता (गहरी ईमानदार साझेदारी) है:",
    opts: [
      { en: "The foundation of everything", hi: "सब कुछ की नींव", tag: "emotional_primary" },
      { en: "Important but built over time", hi: "महत्वपूर्ण लेकिन समय के साथ बनती है", tag: "balanced_intimacy" },
      { en: "Something I find challenging but desire", hi: "कुछ जो मुझे चुनौतीपूर्ण लगता है लेकिन चाहता हूँ", tag: "fearful" },
      { en: "Something I'm not naturally inclined toward", hi: "कुछ जिसकी ओर मैं स्वाभाविक रूप से नहीं जाता", tag: "avoidant_intimacy" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "How do you feel about your partner having emotional intimacy with close friends?",
    hi: "आपके साथी का करीबी दोस्तों के साथ भावनात्मक अंतरंगता के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "Healthy and necessary — I'm not their only support", hi: "स्वस्थ और जरूरी — मैं उनका एकमात्र समर्थन नहीं हूँ", tag: "secure" },
      { en: "Fine as long as I know about it", hi: "ठीक है जब तक मुझे पता हो", tag: "balanced_intimacy" },
      { en: "A little jealous if it's deeper than with me", hi: "थोड़ा ईर्ष्यालु अगर यह मेरे साथ से गहरा हो", tag: "anxious" },
      { en: "Bothered — emotional intimacy should be reserved for us", hi: "परेशान — भावनात्मक अंतरंगता हम तक सीमित होनी चाहिए", tag: "anxious_high" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "How often do you need quality one-on-one time with your partner?",
    hi: "आपको अपने साथी के साथ कितनी बार गुणवत्तापूर्ण एकांत समय चाहिए?",
    opts: [
      { en: "Daily — it keeps us grounded", hi: "रोज — यह हमें जमीन से जोड़े रखता है", tag: "intimacy_high" },
      { en: "A few times a week", hi: "सप्ताह में कुछ बार", tag: "balanced_intimacy" },
      { en: "Weekly is enough — I value independence too", hi: "साप्ताहिक काफी है — मैं स्वतंत्रता भी महत्व देता हूँ", tag: "avoidant_intimacy" },
      { en: "Quality matters more than frequency", hi: "गुणवत्ता आवृत्ति से ज्यादा मायने रखती है", tag: "flexible_intimacy" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "When you haven't connected meaningfully with your partner in a while, you:",
    hi: "जब आप कुछ समय से अपने साथी के साथ सार्थक रूप से नहीं जुड़े हों, तो आप:",
    opts: [
      { en: "Initiate something — plan a date, have a real talk", hi: "कुछ शुरू करते हैं — डेट प्लान करना, असली बात करना", tag: "intimacy_high" },
      { en: "Notice it but wait for them to initiate", hi: "ध्यान देते हैं लेकिन उनके शुरू करने की प्रतीक्षा करते हैं", tag: "anxious" },
      { en: "Feel okay — we're just in a comfortable routine", hi: "ठीक महसूस करते हैं — हम बस एक आरामदायक दिनचर्या में हैं", tag: "avoidant_intimacy" },
      { en: "Feel a quiet loneliness but struggle to name it", hi: "एक शांत अकेलापन महसूस करते हैं लेकिन इसे नाम देने में संघर्ष", tag: "fearful" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "Vulnerability in a relationship — sharing your deepest fears and insecurities — feels:",
    hi: "रिश्ते में कमजोरी — अपने सबसे गहरे डर और असुरक्षाएं साझा करना — महसूस होता है:",
    opts: [
      { en: "Essential — real intimacy requires it", hi: "जरूरी — असली अंतरंगता के लिए यह जरूरी है", tag: "emotional_primary" },
      { en: "Scary but worth it with the right person", hi: "डरावना लेकिन सही व्यक्ति के साथ इसके लायक", tag: "balanced_intimacy" },
      { en: "Something I struggle with deeply", hi: "कुछ जिससे मैं गहराई से संघर्ष करता हूँ", tag: "avoidant_intimacy" },
      { en: "Risky — I've been hurt for being vulnerable before", hi: "जोखिम भरा — पहले कमजोर होने पर मुझे चोट लगी है", tag: "fearful" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "How do you express love most naturally?",
    hi: "आप सबसे स्वाभाविक रूप से प्यार कैसे व्यक्त करते हैं?",
    opts: [
      { en: "Through words — compliments, 'I love you', appreciation", hi: "शब्दों के माध्यम से — तारीफ, 'मैं तुमसे प्यार करता हूँ', सराहना", tag: "words" },
      { en: "Through actions — cooking, fixing, planning", hi: "कार्यों के माध्यम से — खाना बनाना, ठीक करना, योजना बनाना", tag: "acts" },
      { en: "Through physical closeness and touch", hi: "शारीरिक निकटता और स्पर्श के माध्यम से", tag: "touch" },
      { en: "Through quality time and full presence", hi: "गुणवत्तापूर्ण समय और पूर्ण उपस्थिति के माध्यम से", tag: "time" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "In a long marriage, romance:",
    hi: "एक लंबे विवाह में, रोमांस:",
    opts: [
      { en: "Must be actively maintained — it doesn't happen automatically", hi: "सक्रिय रूप से बनाए रखा जाना चाहिए — यह अपने आप नहीं होता", tag: "intimacy_high" },
      { en: "Evolves into something deeper and quieter", hi: "कुछ गहरे और शांत में विकसित होता है", tag: "balanced_intimacy" },
      { en: "Naturally fades — companionship replaces it", hi: "स्वाभाविक रूप से फीका पड़ जाता है — साथीपन इसकी जगह लेता है", tag: "avoidant_intimacy" },
      { en: "Depends on the couple entirely", hi: "पूरी तरह जोड़े पर निर्भर करता है", tag: "flexible_intimacy" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "If your partner stops being physically affectionate without explanation, you:",
    hi: "अगर आपका साथी बिना कारण शारीरिक स्नेह दिखाना बंद कर दे, तो आप:",
    opts: [
      { en: "Ask directly — something is clearly bothering them", hi: "सीधे पूछते हैं — कुछ स्पष्ट रूप से उन्हें परेशान कर रहा है", tag: "secure" },
      { en: "Worry silently and wonder what you did wrong", hi: "चुपचाप चिंता करते हैं और सोचते हैं आपने क्या गलत किया", tag: "anxious" },
      { en: "Give them space — they'll come around", hi: "उन्हें स्थान देते हैं — वे वापस आएंगे", tag: "avoidant_intimacy" },
      { en: "Feel deeply hurt but not say anything", hi: "बहुत आहत महसूस करते हैं लेकिन कुछ नहीं कहते", tag: "fearful" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "Your idea of a perfect intimate evening with your partner is:",
    hi: "अपने साथी के साथ एक सही अंतरंग शाम की आपकी कल्पना है:",
    opts: [
      { en: "Deep conversation over dinner with no phones", hi: "बिना फोन के डिनर पर गहरी बातचीत", tag: "emotional_primary" },
      { en: "A shared activity you both love", hi: "एक साझा गतिविधि जो आप दोनों पसंद करते हैं", tag: "time" },
      { en: "Physical closeness, warmth, and affection", hi: "शारीरिक निकटता, गर्मजोशी और स्नेह", tag: "touch" },
      { en: "Simply being together without agenda", hi: "बस बिना किसी एजेंडे के साथ रहना", tag: "balanced_intimacy" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "How important is it that your partner is also your best friend?",
    hi: "यह कितना महत्वपूर्ण है कि आपका साथी आपका सबसे अच्छा दोस्त भी हो?",
    opts: [
      { en: "Most important — I want a friend more than a spouse", hi: "सबसे महत्वपूर्ण — मुझे जीवनसाथी से ज्यादा दोस्त चाहिए", tag: "emotional_primary" },
      { en: "Very important but different from friendship", hi: "बहुत महत्वपूर्ण लेकिन दोस्ती से अलग", tag: "balanced_intimacy" },
      { en: "Nice but not necessary — roles can be separate", hi: "अच्छा है लेकिन जरूरी नहीं — भूमिकाएं अलग हो सकती हैं", tag: "independent" },
      { en: "I have friends for friendship, spouse for partnership", hi: "दोस्ती के लिए दोस्त हैं, साझेदारी के लिए जीवनसाथी", tag: "avoidant_intimacy" }
    ]
  },
  {
    cat: 4, gender: "all", region: "all",
    en: "When your partner is physically unwell for a long period, your instinct is to:",
    hi: "जब आपका साथी लंबे समय से शारीरिक रूप से अस्वस्थ हो, तो आपकी प्रवृत्ति है:",
    opts: [
      { en: "Be their full caretaker without hesitation", hi: "बिना झिझक उनका पूर्ण देखभालकर्ता बनना", tag: "acts" },
      { en: "Manage it together — you're a team", hi: "साथ मिलकर संभालना — आप एक टीम हैं", tag: "collaborative" },
      { en: "Do what's needed but find it emotionally draining", hi: "जो जरूरी हो वो करना लेकिन भावनात्मक रूप से थका देने वाला लगना", tag: "avoidant_intimacy" },
      { en: "Be present but need space for your own emotions too", hi: "उपस्थित रहना लेकिन अपनी भावनाओं के लिए भी स्थान चाहिए", tag: "balanced_intimacy" }
    ]
  },

  // ─── CATEGORY 5: RELIGION & CULTURE ───────────────────────────
  {
    cat: 5, gender: "all", region: "all",
    en: "Religion in your daily life is:",
    hi: "आपके दैनिक जीवन में धर्म है:",
    opts: [
      { en: "Central — prayer and practice are part of my routine", hi: "केंद्रीय — प्रार्थना और अभ्यास मेरी दिनचर्या का हिस्सा हैं", tag: "devout" },
      { en: "Present but personal — I practice privately", hi: "उपस्थित लेकिन व्यक्तिगत — मैं निजी तौर पर अभ्यास करता हूँ", tag: "moderate_religious" },
      { en: "Cultural identity more than active practice", hi: "सक्रिय अभ्यास से ज्यादा सांस्कृतिक पहचान", tag: "cultural_religious" },
      { en: "Not a significant part of my life", hi: "मेरे जीवन का महत्वपूर्ण हिस्सा नहीं", tag: "secular" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "Your partner follows a different religion than you. This:",
    hi: "आपका साथी आपसे अलग धर्म का पालन करता है। यह:",
    opts: [
      { en: "Is a dealbreaker for me", hi: "मेरे लिए एक सौदा तोड़ने वाली बात है", tag: "devout" },
      { en: "Is challenging but manageable with mutual respect", hi: "चुनौतीपूर्ण है लेकिन आपसी सम्मान से संभव है", tag: "moderate_religious" },
      { en: "Doesn't bother me as long as they respect mine", hi: "मुझे परेशान नहीं करता जब तक वे मेरा सम्मान करें", tag: "cultural_religious" },
      { en: "Is completely fine — faith is personal", hi: "बिल्कुल ठीक है — आस्था व्यक्तिगत है", tag: "secular" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "How should children be raised with respect to religion?",
    hi: "धर्म के संदर्भ में बच्चों की परवरिश कैसे होनी चाहिए?",
    opts: [
      { en: "In my religion — it's their heritage", hi: "मेरे धर्म में — यह उनकी विरासत है", tag: "devout" },
      { en: "Exposed to both parents' faiths and allowed to choose", hi: "दोनों माता-पिता की आस्थाओं से परिचित कराया जाए और चुनने दिया जाए", tag: "balanced_religion" },
      { en: "With cultural traditions but no enforced belief", hi: "सांस्कृतिक परंपराओं के साथ लेकिन कोई जबरदस्ती नहीं", tag: "cultural_religious" },
      { en: "Free to explore spirituality independently", hi: "स्वतंत्र रूप से अध्यात्म की खोज करने के लिए", tag: "secular" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "Religious rituals and festivals in marriage should be:",
    hi: "विवाह में धार्मिक अनुष्ठान और त्योहार होने चाहिए:",
    opts: [
      { en: "Observed fully — it brings family together", hi: "पूरी तरह मनाए — यह परिवार को एकसाथ लाता है", tag: "devout" },
      { en: "Observed but my partner isn't obligated to participate", hi: "मनाए लेकिन मेरे साथी के लिए भाग लेना अनिवार्य नहीं", tag: "moderate_religious" },
      { en: "A personal choice for each individual", hi: "प्रत्येक व्यक्ति के लिए व्यक्तिगत विकल्प", tag: "cultural_religious" },
      { en: "Not a priority in our household", hi: "हमारे घर में प्राथमिकता नहीं", tag: "secular" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "Caste in the context of marriage is:",
    hi: "विवाह के संदर्भ में जाति है:",
    opts: [
      { en: "An important factor my family and I consider", hi: "एक महत्वपूर्ण कारक जिसे मेरा परिवार और मैं मानते हैं", tag: "traditional_culture" },
      { en: "Something I personally don't prioritize but family does", hi: "कुछ जिसे मैं व्यक्तिगत रूप से प्राथमिकता नहीं देता लेकिन परिवार देता है", tag: "cultural_religious" },
      { en: "Irrelevant — character matters not caste", hi: "अप्रासंगिक — चरित्र मायने रखता है, जाति नहीं", tag: "secular" },
      { en: "A social reality I navigate sensitively", hi: "एक सामाजिक वास्तविकता जिसे मैं संवेदनशीलता से संभालता हूँ", tag: "moderate_religious" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "How do you feel about your partner not participating in your religious practices?",
    hi: "आपके साथी के आपके धार्मिक अभ्यासों में भाग न लेने के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "It would deeply bother me — faith is central to who I am", hi: "यह मुझे गहराई से परेशान करेगा — आस्था मेरी पहचान का केंद्र है", tag: "devout" },
      { en: "I'd prefer participation but wouldn't force it", hi: "मैं भागीदारी पसंद करूँगा लेकिन मजबूर नहीं करूँगा", tag: "moderate_religious" },
      { en: "Fine — faith is personal, not shared obligation", hi: "ठीक है — आस्था व्यक्तिगत है, साझा दायित्व नहीं", tag: "secular" },
      { en: "I'd want respect for my practices even without participation", hi: "मैं भागीदारी के बिना भी अपनी प्रथाओं के लिए सम्मान चाहूँगा", tag: "balanced_religion" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "Astrology and Kundali matching in marriage decisions:",
    hi: "विवाह निर्णयों में ज्योतिष और कुंडली मिलान:",
    opts: [
      { en: "Very important — I take it seriously", hi: "बहुत महत्वपूर्ण — मैं इसे गंभीरता से लेता हूँ", tag: "traditional_culture" },
      { en: "Consider it but won't let it override my heart", hi: "इसे मानता हूँ लेकिन दिल को नकारने नहीं दूँगा", tag: "moderate_religious" },
      { en: "Cultural tradition I respect but don't believe in", hi: "सांस्कृतिक परंपरा जिसका मैं सम्मान करता हूँ लेकिन मानता नहीं", tag: "cultural_religious" },
      { en: "Superstition — no basis in reality", hi: "अंधविश्वास — वास्तविकता में कोई आधार नहीं", tag: "secular" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "The role of spirituality vs organized religion in your life:",
    hi: "आपके जीवन में आध्यात्मिकता बनाम संगठित धर्म की भूमिका:",
    opts: [
      { en: "Organized religion gives me community and structure", hi: "संगठित धर्म मुझे समुदाय और संरचना देता है", tag: "devout" },
      { en: "I am more spiritual than religious", hi: "मैं धार्मिक से ज्यादा आध्यात्मिक हूँ", tag: "cultural_religious" },
      { en: "Neither plays a significant role for me", hi: "कोई भी मेरे लिए महत्वपूर्ण भूमिका नहीं निभाता", tag: "secular" },
      { en: "Both coexist comfortably in my life", hi: "दोनों मेरे जीवन में आराम से सह-अस्तित्व में हैं", tag: "balanced_religion" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "If you and your partner's families have conflicting cultural expectations about the wedding:",
    hi: "अगर आपके और आपके साथी के परिवारों की शादी के बारे में परस्पर विरोधी सांस्कृतिक अपेक्षाएं हों:",
    opts: [
      { en: "Prioritize our own preferences as the couple", hi: "जोड़े के रूप में अपनी प्राथमिकताओं को प्राथमिकता दें", tag: "nuclear" },
      { en: "Find a compromise that honors both traditions", hi: "एक समझौता खोजें जो दोनों परंपराओं का सम्मान करे", tag: "balanced_religion" },
      { en: "Let the elders decide — they know better", hi: "बुजुर्गों को फैसला करने दें — वे बेहतर जानते हैं", tag: "traditional_culture" },
      { en: "Avoid conflict and go along with whatever reduces tension", hi: "संघर्ष से बचें और जो तनाव कम करे उसके साथ जाएं", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "Religious or cultural identity in your marriage should:",
    hi: "आपके विवाह में धार्मिक या सांस्कृतिक पहचान होनी चाहिए:",
    opts: [
      { en: "Be preserved and passed to children", hi: "संरक्षित और बच्चों को दी जाए", tag: "devout" },
      { en: "Be respected by both partners equally", hi: "दोनों साथियों द्वारा समान रूप से सम्मानित हो", tag: "balanced_religion" },
      { en: "Evolve organically as the family does", hi: "परिवार के साथ स्वाभाविक रूप से विकसित हो", tag: "flexible" },
      { en: "Not be a defining element of the marriage", hi: "विवाह का निर्णायक तत्व न बने", tag: "secular" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "Food restrictions based on religion (vegetarian, halal, kosher) in a shared household:",
    hi: "साझा घर में धर्म आधारित भोजन प्रतिबंध (शाकाहारी, हलाल, कोशर):",
    opts: [
      { en: "My restrictions apply to the whole household", hi: "मेरे प्रतिबंध पूरे घर पर लागू होते हैं", tag: "devout" },
      { en: "Each person cooks and eats according to their belief", hi: "प्रत्येक व्यक्ति अपनी आस्था के अनुसार पकाता और खाता है", tag: "secular" },
      { en: "We'd find common ground together", hi: "हम मिलकर साझा आधार खोजेंगे", tag: "balanced_religion" },
      { en: "A potential issue I'd want to discuss before marriage", hi: "एक संभावित मुद्दा जिस पर मैं विवाह से पहले चर्चा करना चाहूँगा", tag: "moderate_religious" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "How important is it that your partner shares your cultural background?",
    hi: "यह कितना महत्वपूर्ण है कि आपका साथी आपकी सांस्कृतिक पृष्ठभूमि साझा करे?",
    opts: [
      { en: "Very — shared culture is the foundation of understanding", hi: "बहुत — साझा संस्कृति समझ की नींव है", tag: "traditional_culture" },
      { en: "Helpful but not essential", hi: "सहायक लेकिन जरूरी नहीं", tag: "moderate_religious" },
      { en: "Different cultures can enrich a relationship", hi: "अलग संस्कृतियाँ एक रिश्ते को समृद्ध कर सकती हैं", tag: "secular" },
      { en: "Values matter more than cultural labels", hi: "मूल्य सांस्कृतिक लेबल से ज्यादा मायने रखते हैं", tag: "balanced_religion" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "Your partner wants to convert to your religion. You feel:",
    hi: "आपका साथी आपके धर्म में परिवर्तित होना चाहता है। आप महसूस करते हैं:",
    opts: [
      { en: "Happy — it will bring us closer", hi: "खुश — इससे हम करीब आएंगे", tag: "devout" },
      { en: "Touched but want it to be genuine not for me", hi: "भावुक लेकिन चाहता हूँ यह सच्चा हो, मेरे लिए नहीं", tag: "moderate_religious" },
      { en: "Unnecessary — I never expected or wanted that", hi: "अनावश्यक — मैंने कभी यह उम्मीद या इच्छा नहीं की", tag: "balanced_religion" },
      { en: "Uncomfortable — it feels too much pressure on them", hi: "असहज — यह उन पर बहुत दबाव जैसा लगता है", tag: "secular" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "How do you handle it when someone criticizes your religion or culture?",
    hi: "जब कोई आपके धर्म या संस्कृति की आलोचना करे तो आप कैसे संभालते हैं?",
    opts: [
      { en: "Defend it firmly — it's part of my identity", hi: "दृढ़ता से बचाव करते हैं — यह मेरी पहचान का हिस्सा है", tag: "devout" },
      { en: "Engage thoughtfully and share my perspective", hi: "विचारपूर्वक संलग्न होते हैं और अपना दृष्टिकोण साझा करते हैं", tag: "moderate_religious" },
      { en: "Listen and consider if there's truth in the criticism", hi: "सुनते हैं और मानते हैं कि आलोचना में सच्चाई हो सकती है", tag: "secular" },
      { en: "Feel hurt but rarely confront it directly", hi: "आहत महसूस करते हैं लेकिन शायद ही सीधे सामना करते हैं", tag: "conflict_avoidant" }
    ]
  },
  {
    cat: 5, gender: "all", region: "all",
    en: "In an interfaith marriage, the dominant religion practiced at home should be:",
    hi: "अंतरधार्मिक विवाह में, घर पर प्रमुख रूप से प्रचलित धर्म होना चाहिए:",
    opts: [
      { en: "Mine — I'm unwilling to compromise on this", hi: "मेरा — मैं इस पर समझौता करने को तैयार नहीं हूँ", tag: "devout" },
      { en: "Decided mutually before marriage", hi: "विवाह से पहले आपसी रूप से तय किया गया", tag: "balanced_religion" },
      { en: "Neither — we create our own spiritual household", hi: "कोई नहीं — हम अपना आध्यात्मिक घर बनाते हैं", tag: "secular" },
      { en: "Both equally — rotating or celebrating all", hi: "दोनों समान रूप से — बारी-बारी से या सब मनाते हुए", tag: "cultural_religious" }
    ]
  },

  // ─── CATEGORY 6: LIFE VISION & AMBITION ───────────────────────
  {
    cat: 6, gender: "all", region: "all",
    en: "In 10 years, your ideal life looks like:",
    hi: "10 साल में, आपकी आदर्श जिंदगी इस तरह दिखती है:",
    opts: [
      { en: "Financially free with a close family", hi: "वित्तीय रूप से स्वतंत्र और करीबी परिवार के साथ", tag: "balanced_ambition" },
      { en: "At the peak of my career and professional growth", hi: "करियर और व्यावसायिक विकास के शीर्ष पर", tag: "career_driven" },
      { en: "Living simply with love, health and peace", hi: "प्यार, स्वास्थ्य और शांति के साथ सादगी से जीना", tag: "lifestyle_first" },
      { en: "Having made a meaningful impact on my community", hi: "अपने समुदाय पर एक सार्थक प्रभाव डालना", tag: "purpose_driven" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "Career ambition in your partner is:",
    hi: "आपके साथी में करियर की महत्वाकांक्षा है:",
    opts: [
      { en: "Attractive and inspiring", hi: "आकर्षक और प्रेरणादायक", tag: "career_driven" },
      { en: "Good but shouldn't dominate the relationship", hi: "अच्छी है लेकिन रिश्ते पर हावी नहीं होनी चाहिए", tag: "balanced_ambition" },
      { en: "Less important than their character and values", hi: "उनके चरित्र और मूल्यों से कम महत्वपूर्ण", tag: "lifestyle_first" },
      { en: "Depends — ambition without purpose feels empty", hi: "निर्भर करता है — उद्देश्य के बिना महत्वाकांक्षा खोखली लगती है", tag: "purpose_driven" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "If your career required relocating to another city or country, you would:",
    hi: "अगर आपके करियर के लिए किसी अन्य शहर या देश जाना जरूरी हो, तो आप:",
    opts: [
      { en: "Go — career opportunities don't wait", hi: "जाएंगे — करियर के अवसर इंतजार नहीं करते", tag: "career_driven" },
      { en: "Discuss it fully with partner before deciding", hi: "फैसला करने से पहले साथी के साथ पूरी चर्चा करेंगे", tag: "balanced_ambition" },
      { en: "Decline if it disrupts our family stability", hi: "मना कर देंगे अगर इससे हमारी पारिवारिक स्थिरता बाधित हो", tag: "lifestyle_first" },
      { en: "Go only if partner can come too", hi: "तभी जाएंगे अगर साथी भी आ सके", tag: "collaborative" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "How do you feel about your partner earning significantly more than you?",
    hi: "आपके साथी का आपसे काफी अधिक कमाने के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "Great — we're a team, income is shared", hi: "बढ़िया — हम एक टीम हैं, आय साझा है", tag: "egalitarian" },
      { en: "Fine but I'd want to grow my own income too", hi: "ठीक है लेकिन मैं अपनी आय भी बढ़ाना चाहूँगा", tag: "balanced_ambition" },
      { en: "A little emasculating if I'm the man", hi: "पुरुष होने पर थोड़ा पुरुषत्व को ठेस पहुँचाने वाला", tag: "traditional_gender" },
      { en: "Empowering — I admire ambition", hi: "सशक्त बनाने वाला — मैं महत्वाकांक्षा की प्रशंसा करता हूँ", tag: "progressive" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "Work-life balance for you means:",
    hi: "कार्य-जीवन संतुलन आपके लिए मतलब है:",
    opts: [
      { en: "Work hard for a period, then prioritize life", hi: "एक अवधि के लिए कड़ी मेहनत करना, फिर जीवन को प्राथमिकता देना", tag: "career_driven" },
      { en: "Always protecting family time — non-negotiable", hi: "हमेशा परिवार के समय की रक्षा करना — अपरिवर्तनीय", tag: "lifestyle_first" },
      { en: "It's an ongoing negotiation, not a fixed formula", hi: "यह एक चल रही बातचीत है, कोई तय फार्मूला नहीं", tag: "balanced_ambition" },
      { en: "Integration — work and life don't need to be separate", hi: "एकीकरण — काम और जीवन को अलग रहने की जरूरत नहीं", tag: "purpose_driven" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "Your partner wants to start a business that requires your financial support. You:",
    hi: "आपका साथी एक व्यवसाय शुरू करना चाहता है जिसके लिए आपके वित्तीय समर्थन की जरूरत है। आप:",
    opts: [
      { en: "Support fully — we build together or not at all", hi: "पूरी तरह समर्थन करते हैं — हम साथ बनाते हैं या बिल्कुल नहीं", tag: "collaborative" },
      { en: "Support with a realistic business plan in place", hi: "एक वास्तविक व्यवसाय योजना के साथ समर्थन करते हैं", tag: "balanced_ambition" },
      { en: "Feel anxious but try to be supportive", hi: "चिंतित महसूस करते हैं लेकिन सहयोगी होने की कोशिश करते हैं", tag: "anxious_money" },
      { en: "Need convincing — financial risk scares me", hi: "समझाने की जरूरत है — वित्तीय जोखिम मुझे डराता है", tag: "scarcity" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "How important is social status and reputation in your life choices?",
    hi: "आपके जीवन के चुनावों में सामाजिक स्थिति और प्रतिष्ठा कितनी महत्वपूर्ण है?",
    opts: [
      { en: "Very — what people think affects my choices significantly", hi: "बहुत — लोग क्या सोचते हैं यह मेरे चुनावों को काफी प्रभावित करता है", tag: "traditional_culture" },
      { en: "Somewhat — I care about reputation but not obsessively", hi: "कुछ हद तक — मुझे प्रतिष्ठा की परवाह है लेकिन जुनूनी नहीं", tag: "balanced_ambition" },
      { en: "Minimally — I live by my own values first", hi: "न्यूनतम — मैं पहले अपने मूल्यों के अनुसार जीता हूँ", tag: "purpose_driven" },
      { en: "Not at all — authenticity over reputation", hi: "बिल्कुल नहीं — प्रतिष्ठा से ज्यादा प्रामाणिकता", tag: "secular" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "If you had to choose between a high-paying job you dislike and a fulfilling job with lower pay:",
    hi: "अगर आपको एक नापसंद लेकिन अच्छी तनख्वाह वाली नौकरी और कम वेतन वाली संतुष्टिदायक नौकरी में चुनना हो:",
    opts: [
      { en: "Fulfilling job — happiness matters more", hi: "संतुष्टिदायक नौकरी — खुशी ज्यादा मायने रखती है", tag: "purpose_driven" },
      { en: "High paying — financial security for family comes first", hi: "अच्छी तनख्वाह — परिवार के लिए वित्तीय सुरक्षा पहले", tag: "career_driven" },
      { en: "Balance both — work hard to build options", hi: "दोनों संतुलित करें — विकल्प बनाने के लिए कड़ी मेहनत करें", tag: "balanced_ambition" },
      { en: "Fulfilling job but work on building passive income", hi: "संतुष्टिदायक नौकरी लेकिन निष्क्रिय आय बनाने पर काम करें", tag: "growth_finance" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "How much of your personal ambitions are you willing to set aside for your partner's goals?",
    hi: "आप अपने साथी के लक्ष्यों के लिए अपनी व्यक्तिगत महत्वाकांक्षाओं को कितना अलग रखने को तैयार हैं?",
    opts: [
      { en: "Significantly — love requires sacrifice", hi: "काफी — प्यार में बलिदान चाहिए", tag: "traditional_gender" },
      { en: "Some — but not at the cost of my core goals", hi: "कुछ — लेकिन अपने मुख्य लक्ष्यों की कीमत पर नहीं", tag: "balanced_ambition" },
      { en: "Minimally — we support each other without giving up ourselves", hi: "न्यूनतम — हम खुद को छोड़े बिना एक-दूसरे का समर्थन करते हैं", tag: "egalitarian" },
      { en: "None — my ambitions define me", hi: "कुछ नहीं — मेरी महत्वाकांक्षाएं मुझे परिभाषित करती हैं", tag: "career_driven" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "Your definition of 'success' in life is:",
    hi: "जीवन में 'सफलता' की आपकी परिभाषा है:",
    opts: [
      { en: "Financial freedom and security", hi: "वित्तीय स्वतंत्रता और सुरक्षा", tag: "career_driven" },
      { en: "Deep relationships and love", hi: "गहरे रिश्ते और प्यार", tag: "lifestyle_first" },
      { en: "Fulfilling my potential and leaving a legacy", hi: "अपनी क्षमता को पूरा करना और विरासत छोड़ना", tag: "purpose_driven" },
      { en: "Balance — health, love, purpose, and comfort", hi: "संतुलन — स्वास्थ्य, प्यार, उद्देश्य और आराम", tag: "balanced_ambition" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "How do you feel about having children?",
    hi: "बच्चे पैदा करने के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "Definitely want children — it's central to my life vision", hi: "बिल्कुल बच्चे चाहिए — यह मेरे जीवन दृष्टि का केंद्र है", tag: "lifestyle_first" },
      { en: "Want children but at the right time", hi: "बच्चे चाहिए लेकिन सही समय पर", tag: "balanced_ambition" },
      { en: "Open to it but it's not a core need", hi: "इसके लिए खुला हूँ लेकिन यह मेरी मूल जरूरत नहीं", tag: "flexible" },
      { en: "Child-free is a valid and preferred choice for me", hi: "बाल-मुक्त मेरे लिए एक वैध और पसंदीदा विकल्प है", tag: "career_driven" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "When you think about growing old with your partner, you imagine:",
    hi: "जब आप अपने साथी के साथ बूढ़े होने के बारे में सोचते हैं, तो आप कल्पना करते हैं:",
    opts: [
      { en: "A deep enduring friendship and companionship", hi: "एक गहरी स्थायी दोस्ती और साथीपन", tag: "lifestyle_first" },
      { en: "Having built something meaningful together", hi: "साथ मिलकर कुछ सार्थक बनाना", tag: "purpose_driven" },
      { en: "Stability, health and comfortable security", hi: "स्थिरता, स्वास्थ्य और आरामदायक सुरक्षा", tag: "balanced_ambition" },
      { en: "Honestly, I struggle to picture the long-term", hi: "सच कहूँ तो, मुझे दीर्घकालिक की कल्पना करने में संघर्ष होता है", tag: "avoidant" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "How do you respond when your partner achieves more success than you?",
    hi: "जब आपका साथी आपसे अधिक सफलता प्राप्त करे तो आप कैसे प्रतिक्रिया करते हैं?",
    opts: [
      { en: "Genuinely proud and celebrate them fully", hi: "सच्चे दिल से गर्वित और उनका पूरा जश्न मनाते हैं", tag: "secure" },
      { en: "Happy but privately motivated to do more myself", hi: "खुश लेकिन निजी तौर पर खुद और करने के लिए प्रेरित", tag: "growth" },
      { en: "A complicated mix of pride and insecurity", hi: "गर्व और असुरक्षा का एक जटिल मिश्रण", tag: "anxious" },
      { en: "Subtly competitive even if I don't show it", hi: "सूक्ष्म रूप से प्रतिस्पर्धी भले ही मैं इसे न दिखाऊं", tag: "aggressive" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "Your partner wants to take a career break to raise children. You feel:",
    hi: "आपका साथी बच्चों की परवरिश के लिए करियर ब्रेक लेना चाहता है। आप महसूस करते हैं:",
    opts: [
      { en: "Fully supportive — it's their right and choice", hi: "पूरी तरह सहयोगी — यह उनका अधिकार और विकल्प है", tag: "progressive" },
      { en: "Supportive if financially sustainable", hi: "वित्तीय रूप से टिकाऊ होने पर सहयोगी", tag: "balanced_ambition" },
      { en: "Prefer both partners continue working if possible", hi: "अगर संभव हो तो दोनों साथियों का काम जारी रखना पसंद करते हैं", tag: "egalitarian" },
      { en: "Expected for women, less natural for men", hi: "महिलाओं के लिए अपेक्षित, पुरुषों के लिए कम स्वाभाविक", tag: "traditional_gender" }
    ]
  },
  {
    cat: 6, gender: "all", region: "all",
    en: "How often do you reassess and adjust your life goals?",
    hi: "आप अपने जीवन के लक्ष्यों का पुनर्मूल्यांकन और समायोजन कितनी बार करते हैं?",
    opts: [
      { en: "Regularly — growth requires updating your vision", hi: "नियमित रूप से — विकास के लिए अपने दृष्टिकोण को अपडेट करना जरूरी है", tag: "growth" },
      { en: "When life circumstances significantly change", hi: "जब जीवन की परिस्थितियाँ काफी बदल जाएं", tag: "balanced_ambition" },
      { en: "Rarely — I set goals and stick to them", hi: "शायद ही — मैं लक्ष्य तय करता हूँ और उन पर टिका रहता हूँ", tag: "career_driven" },
      { en: "I struggle to set concrete long-term goals", hi: "मुझे ठोस दीर्घकालिक लक्ष्य तय करने में संघर्ष होता है", tag: "avoidant" }
    ]
  },

  // ─── CATEGORY 7: COMMUNICATION & TRUST ────────────────────────
  {
    cat: 7, gender: "all", region: "all",
    en: "When you have something difficult to tell your partner, you:",
    hi: "जब आपके पास अपने साथी को कुछ मुश्किल बताना हो, तो आप:",
    opts: [
      { en: "Say it directly — honesty is the foundation", hi: "सीधे कहते हैं — ईमानदारी नींव है", tag: "transparent" },
      { en: "Find the right moment and soften it carefully", hi: "सही पल खोजते हैं और इसे सावधानी से नरम करते हैं", tag: "diplomatic" },
      { en: "Delay it hoping the situation changes", hi: "देरी करते हैं यह उम्मीद में कि स्थिति बदल जाए", tag: "avoidant_comm" },
      { en: "Struggle to say it at all — drop hints instead", hi: "इसे कहने में संघर्ष होता है — इसके बजाय संकेत देते हैं", tag: "indirect" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "In your ideal relationship, communication looks like:",
    hi: "आपके आदर्श रिश्ते में, संवाद इस तरह दिखता है:",
    opts: [
      { en: "Daily check-ins — how are you, what are you feeling", hi: "रोज की जाँच — आप कैसे हैं, क्या महसूस कर रहे हैं", tag: "intimacy_high" },
      { en: "Open dialogue when needed without forced frequency", hi: "जरूरत पड़ने पर खुली बातचीत, बिना जबरदस्ती आवृत्ति के", tag: "balanced_comm" },
      { en: "Few words but deeply meaningful when we do talk", hi: "कम शब्द लेकिन जब बात करें तो बहुत सार्थक", tag: "avoidant_comm" },
      { en: "Full honesty even when it's uncomfortable", hi: "पूर्ण ईमानदारी भले ही यह असहज हो", tag: "transparent" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "How do you feel about your partner checking your phone?",
    hi: "आपके साथी के आपका फोन चेक करने के बारे में आप कैसा महसूस करते हैं?",
    opts: [
      { en: "Fine — I have nothing to hide", hi: "ठीक है — मेरे पास छिपाने के लिए कुछ नहीं", tag: "transparent" },
      { en: "I'd want to know why they feel the need", hi: "मैं जानना चाहूँगा कि उन्हें यह जरूरत क्यों महसूस होती है", tag: "balanced_comm" },
      { en: "Uncomfortable — privacy matters even in marriage", hi: "असहज — विवाह में भी गोपनीयता मायने रखती है", tag: "independent" },
      { en: "It depends on the level of trust we've built", hi: "यह उस विश्वास स्तर पर निर्भर करता है जो हमने बनाया है", tag: "diplomatic" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "When you sense something is bothering your partner but they say 'nothing', you:",
    hi: "जब आपको लगे कि कुछ आपके साथी को परेशान कर रहा है लेकिन वे कहें 'कुछ नहीं', तो आप:",
    opts: [
      { en: "Gently press — you know something is wrong", hi: "धीरे से दबाते हैं — आपको पता है कुछ गलत है", tag: "intimacy_high" },
      { en: "Leave space — they'll share when ready", hi: "स्थान छोड़ते हैं — वे तैयार होने पर शेयर करेंगे", tag: "balanced_comm" },
      { en: "Take them at their word and move on", hi: "उनकी बात को सच मानते हैं और आगे बढ़ते हैं", tag: "avoidant_comm" },
      { en: "Feel frustrated that they won't open up", hi: "निराश महसूस करते हैं कि वे नहीं खुलेंगे", tag: "anxious" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "How transparent should partners be about their past (relationships, experiences)?",
    hi: "साझेदारों को अपने अतीत (रिश्ते, अनुभव) के बारे में कितना पारदर्शी होना चाहिए?",
    opts: [
      { en: "Fully — no secrets between life partners", hi: "पूरी तरह — जीवन साझेदारों के बीच कोई रहस्य नहीं", tag: "transparent" },
      { en: "The relevant parts — context without details", hi: "प्रासंगिक हिस्से — विवरण के बिना संदर्भ", tag: "diplomatic" },
      { en: "Minimal — past is past and doesn't define us", hi: "न्यूनतम — अतीत, अतीत है और हमें परिभाषित नहीं करता", tag: "avoidant_comm" },
      { en: "Whatever they're comfortable sharing", hi: "जो भी वे शेयर करने में सहज हों", tag: "balanced_comm" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "Trust in a new relationship is best built through:",
    hi: "नए रिश्ते में विश्वास सबसे अच्छे से किसके माध्यम से बनता है:",
    opts: [
      { en: "Consistent small actions over time", hi: "समय के साथ लगातार छोटी क्रियाएं", tag: "secure" },
      { en: "Deep honest conversations early on", hi: "शुरुआत में गहरी ईमानदार बातचीत", tag: "transparent" },
      { en: "Seeing how they treat others around them", hi: "देखना कि वे अपने आस-पास के लोगों के साथ कैसा व्यवहार करते हैं", tag: "balanced_comm" },
      { en: "Time — trust cannot be rushed", hi: "समय — विश्वास को जल्दी नहीं बनाया जा सकता", tag: "avoidant_comm" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "White lies to protect your partner's feelings are:",
    hi: "अपने साथी की भावनाओं की रक्षा के लिए सफेद झूठ हैं:",
    opts: [
      { en: "Acceptable — kindness sometimes requires it", hi: "स्वीकार्य — दयालुता के लिए कभी-कभी जरूरी", tag: "diplomatic" },
      { en: "Risky — they erode trust over time", hi: "जोखिम भरे — ये समय के साथ विश्वास को नष्ट करते हैं", tag: "transparent" },
      { en: "Necessary in relationships — brutal honesty hurts", hi: "रिश्तों में जरूरी — क्रूर ईमानदारी दर्द देती है", tag: "conflict_avoidant" },
      { en: "Acceptable sometimes — context determines it", hi: "कभी-कभी स्वीकार्य — संदर्भ इसे निर्धारित करता है", tag: "balanced_comm" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "How do you handle it when you discover your partner has lied to you?",
    hi: "जब आप पाते हैं कि आपके साथी ने आपसे झूठ बोला, तो आप कैसे संभालते हैं?",
    opts: [
      { en: "Address it directly and calmly discuss why", hi: "सीधे संबोधित करते हैं और शांति से चर्चा करते हैं कि क्यों", tag: "transparent" },
      { en: "Feel deeply hurt and struggle to move past it", hi: "गहराई से आहत महसूस करते हैं और आगे बढ़ने में संघर्ष", tag: "anxious" },
      { en: "Depend on the severity — small lies vs big ones", hi: "गंभीरता पर निर्भर — छोटे झूठ बनाम बड़े", tag: "balanced_comm" },
      { en: "Lose significant trust that takes a long time to rebuild", hi: "काफी विश्वास खो देते हैं जिसे बनाने में लंबा समय लगता है", tag: "fearful" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "How comfortable are you with silence in a relationship?",
    hi: "रिश्ते में चुप्पी के साथ आप कितने सहज हैं?",
    opts: [
      { en: "Very — comfortable silence is intimacy", hi: "बहुत — सहज चुप्पी अंतरंगता है", tag: "secure" },
      { en: "Fine for short periods but I crave conversation", hi: "थोड़े समय के लिए ठीक है लेकिन मुझे बातचीत की चाह है", tag: "intimacy_high" },
      { en: "Uncomfortable — silence feels like something is wrong", hi: "असहज — चुप्पी लगती है जैसे कुछ गलत है", tag: "anxious" },
      { en: "Prefer it — words often create unnecessary drama", hi: "पसंद करता हूँ — शब्द अक्सर अनावश्यक नाटक बनाते हैं", tag: "avoidant_comm" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "When your partner shares a problem with you, they mostly need:",
    hi: "जब आपका साथी आपके साथ कोई समस्या साझा करता है, तो उन्हें मुख्यतः चाहिए:",
    opts: [
      { en: "To be listened to without judgment", hi: "बिना निर्णय के सुना जाना", tag: "emotional_primary" },
      { en: "Practical solutions and advice", hi: "व्यावहारिक समाधान और सलाह", tag: "acts" },
      { en: "I ask them first what kind of support they need", hi: "मैं पहले पूछता हूँ कि उन्हें किस तरह का समर्थन चाहिए", tag: "transparent" },
      { en: "Both — listen first then problem-solve together", hi: "दोनों — पहले सुनना फिर मिलकर समस्या हल करना", tag: "collaborative" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "How do you typically communicate when you're upset?",
    hi: "जब आप परेशान होते हैं तो आप सामान्यतः कैसे संवाद करते हैं?",
    opts: [
      { en: "Express it directly but calmly", hi: "सीधे लेकिन शांति से व्यक्त करते हैं", tag: "transparent" },
      { en: "Go quiet and process before speaking", hi: "चुप रहते हैं और बोलने से पहले सोचते हैं", tag: "avoidant_comm" },
      { en: "Might say things in the heat of the moment", hi: "गर्मी में कुछ ऐसा कह सकते हैं जो बाद में पछताएं", tag: "reactive" },
      { en: "Use humor to deflect from the real feeling", hi: "असली भावना से ध्यान हटाने के लिए हास्य का उपयोग", tag: "indirect" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "How much do you share about your daily life with your partner?",
    hi: "आप अपने साथी के साथ अपने दैनिक जीवन के बारे में कितना शेयर करते हैं?",
    opts: [
      { en: "A lot — sharing the mundane is intimacy", hi: "बहुत — साधारण बातें शेयर करना अंतरंगता है", tag: "intimacy_high" },
      { en: "The important things — not every detail", hi: "महत्वपूर्ण चीजें — हर विवरण नहीं", tag: "balanced_comm" },
      { en: "When they ask — I don't volunteer much", hi: "जब वे पूछें — मैं खुद से ज्यादा नहीं बताता", tag: "avoidant_comm" },
      { en: "Selectively — some things I keep to myself", hi: "चुनिंदा रूप से — कुछ चीजें मैं अपने पास रखता हूँ", tag: "independent" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "How do you rebuild trust after it has been broken?",
    hi: "टूटे हुए विश्वास को कैसे दोबारा बनाते हैं?",
    opts: [
      { en: "Through consistent changed behaviour over time", hi: "समय के साथ लगातार बदले हुए व्यवहार के माध्यम से", tag: "secure" },
      { en: "Open conversation and clear accountability", hi: "खुली बातचीत और स्पष्ट जवाबदेही", tag: "transparent" },
      { en: "It depends — some breaks can't be fully healed", hi: "यह निर्भर करता है — कुछ टूटे विश्वास पूरी तरह ठीक नहीं हो सकते", tag: "fearful" },
      { en: "I struggle to trust again once it's broken", hi: "एक बार टूट जाने पर मुझे दोबारा भरोसा करने में संघर्ष होता है", tag: "anxious_high" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "The most important quality in a communicating partner is:",
    hi: "संवाद करने वाले साथी में सबसे महत्वपूर्ण गुण है:",
    opts: [
      { en: "Honesty — even when it's hard to hear", hi: "ईमानदारी — भले ही सुनना कठिन हो", tag: "transparent" },
      { en: "Empathy — feeling heard matters most", hi: "सहानुभूति — सुना हुआ महसूस करना सबसे ज्यादा मायने रखता है", tag: "emotional_primary" },
      { en: "Clarity — saying what you mean without drama", hi: "स्पष्टता — बिना नाटक के जो मतलब हो वो कहना", tag: "balanced_comm" },
      { en: "Patience — not everything needs to be resolved immediately", hi: "धैर्य — हर चीज को तुरंत सुलझाने की जरूरत नहीं", tag: "avoidant_comm" }
    ]
  },
  {
    cat: 7, gender: "all", region: "all",
    en: "When you and your partner have a fundamental difference in values, you believe:",
    hi: "जब आपके और आपके साथी के बीच मूल्यों में मौलिक अंतर हो, तो आपका विश्वास है:",
    opts: [
      { en: "It can be navigated with enough love and respect", hi: "पर्याप्त प्यार और सम्मान के साथ इसे नेविगेट किया जा सकता है", tag: "collaborative" },
      { en: "Core value differences are serious red flags", hi: "मूल मूल्यों में अंतर गंभीर चेतावनी संकेत हैं", tag: "transparent" },
      { en: "We can agree to disagree on some things", hi: "हम कुछ चीजों पर असहमत रहने पर सहमत हो सकते हैं", tag: "balanced_comm" },
      { en: "One person usually adjusts over time", hi: "आमतौर पर एक व्यक्ति समय के साथ समायोजित हो जाता है", tag: "traditional_culture" }
    ]
  }
]