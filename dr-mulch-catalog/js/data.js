/* =========================================================
   Dr. Mulch — catalogue data
   Edit BUSINESS details and PRODUCTS here. Every text field
   has an English (en) and Marathi (mr) version.
   ========================================================= */

const BUSINESS = {
  name: "Dr. Mulch",
  whatsapp: "918830816818",          // country code + number, no "+" or spaces — all enquiries go here
  phone: "+91 88308 16818",
  email: "sales@drmulch.in",
  address: {
    en: "MIDC Area, Nashik, Maharashtra, India",
    mr: "एमआयडीसी परिसर, नाशिक, महाराष्ट्र, भारत",
  },
  hours: { en: "Mon – Sat, 9:00 AM – 7:00 PM", mr: "सोम – शनि, सकाळी ९ ते सायं. ७" },
};

/* Crops used in products & the crop finder */
const CROPS = {
  tomato:      { icon: "🍅", en: "Tomato",       mr: "टोमॅटो" },
  chilli:      { icon: "🌶️", en: "Chilli",       mr: "मिरची" },
  capsicum:    { icon: "🫑", en: "Capsicum",     mr: "ढोबळी मिरची" },
  watermelon:  { icon: "🍉", en: "Watermelon",   mr: "कलिंगड" },
  muskmelon:   { icon: "🍈", en: "Muskmelon",    mr: "खरबूज" },
  cucumber:    { icon: "🥒", en: "Cucumber",     mr: "काकडी" },
  strawberry:  { icon: "🍓", en: "Strawberry",   mr: "स्ट्रॉबेरी" },
  onion:       { icon: "🧅", en: "Onion",        mr: "कांदा" },
  garlic:      { icon: "🧄", en: "Garlic",       mr: "लसूण" },
  brinjal:     { icon: "🍆", en: "Brinjal",      mr: "वांगी" },
  cabbage:     { icon: "🥬", en: "Cabbage",      mr: "कोबी" },
  gourd:       { icon: "🥗", en: "Bitter Gourd", mr: "कारले" },
  banana:      { icon: "🍌", en: "Banana",       mr: "केळी" },
  papaya:      { icon: "🥭", en: "Papaya",       mr: "पपई" },
  pomegranate: { icon: "🔴", en: "Pomegranate",  mr: "डाळिंब" },
  grapes:      { icon: "🍇", en: "Grapes",       mr: "द्राक्षे" },
  turmeric:    { icon: "🫚", en: "Turmeric",     mr: "हळद" },
  nursery:     { icon: "🌱", en: "Nursery",      mr: "रोपवाटिका" },
};

const CATEGORIES = [
  { id: "all",      en: "All Products",   mr: "सर्व उत्पादने" },
  { id: "standard", en: "Standard",       mr: "स्टँडर्ड" },
  { id: "colour",   en: "Colour Mulch",   mr: "रंगीत मल्चिंग" },
  { id: "special",  en: "Speciality",     mr: "विशेष" },
];

/* top = upper (visible) face, bottom = soil-facing face */
const PRODUCTS = [
  {
    id: "silver-black",
    category: "standard",
    badge: { en: "Best Seller", mr: "सर्वाधिक विक्री" },
    top: "#C9CED6", bottom: "#1E1F22", sheen: true,
    name: { en: "Silver-Black Mulch", mr: "सिल्व्हर-ब्लॅक मल्चिंग पेपर" },
    tagline: { en: "Reflects pests, keeps roots cool", mr: "कीड दूर ठेवते, मुळे थंड ठेवते" },
    desc: {
      en: "Our most popular dual-layer film. The silver face reflects sunlight to repel aphids, thrips and whiteflies, while the black face blocks light so weeds can't grow underneath.",
      mr: "आमचा सर्वात लोकप्रिय दुहेरी थराचा पेपर. वरची सिल्व्हर बाजू सूर्यप्रकाश परावर्तित करून मावा, थ्रिप्स आणि पांढरी माशी दूर ठेवते, तर खालची काळी बाजू प्रकाश अडवून तण वाढू देत नाही.",
    },
    features: [
      { en: "Repels sucking pests", mr: "रसशोषक कीड दूर ठेवते" },
      { en: "UV-stabilised for full season", mr: "पूर्ण हंगामासाठी UV-स्थिर" },
      { en: "Up to 100% weed control", mr: "१००% पर्यंत तण नियंत्रण" },
      { en: "Lower soil temperature in summer", mr: "उन्हाळ्यात जमिनीचे तापमान कमी" },
    ],
    crops: ["tomato", "chilli", "capsicum", "watermelon", "muskmelon", "brinjal"],
    microns: [20, 25, 30, 40, 50],
    widths: [3, 4, 5],
    lengths: [400, 500],
    life: { en: "1 – 2 seasons", mr: "१ – २ हंगाम" },
  },
  {
    id: "black",
    category: "standard",
    top: "#1E1F22", bottom: "#1E1F22",
    name: { en: "Black Mulch", mr: "ब्लॅक मल्चिंग पेपर" },
    tagline: { en: "Economical weed blocker", mr: "किफायतशीर तण नियंत्रण" },
    desc: {
      en: "A reliable, budget-friendly film that blocks sunlight completely, stopping weed growth and warming the soil for faster germination in cooler months.",
      mr: "विश्वासार्ह आणि किफायतशीर पेपर जो सूर्यप्रकाश पूर्णपणे अडवतो, तण वाढ थांबवतो आणि थंडीच्या दिवसांत जमीन उबदार ठेवून उगवण जलद करतो.",
    },
    features: [
      { en: "Blocks 100% sunlight", mr: "१००% सूर्यप्रकाश अडवतो" },
      { en: "Warms soil in winter", mr: "हिवाळ्यात जमीन उबदार ठेवतो" },
      { en: "Most economical option", mr: "सर्वात किफायतशीर पर्याय" },
      { en: "Saves irrigation water", mr: "सिंचनाच्या पाण्याची बचत" },
    ],
    crops: ["onion", "garlic", "strawberry", "cucumber", "cabbage", "gourd"],
    microns: [15, 20, 25, 30],
    widths: [3, 4, 5],
    lengths: [400, 500],
    life: { en: "1 season", mr: "१ हंगाम" },
  },
  {
    id: "white-black",
    category: "colour",
    top: "#F4F2EC", bottom: "#1E1F22",
    name: { en: "White-Black Mulch", mr: "व्हाइट-ब्लॅक मल्चिंग पेपर" },
    tagline: { en: "Coolest soil for peak summer", mr: "कडक उन्हाळ्यासाठी सर्वात थंड" },
    desc: {
      en: "The white face reflects the most heat, keeping root zones cool during hot Maharashtra summers. Ideal for summer vegetables and nurseries.",
      mr: "पांढरी बाजू सर्वाधिक उष्णता परावर्तित करते, त्यामुळे महाराष्ट्राच्या कडक उन्हाळ्यात मुळांचा भाग थंड राहतो. उन्हाळी भाजीपाला आणि रोपवाटिकेसाठी उत्तम.",
    },
    features: [
      { en: "Maximum heat reflection", mr: "सर्वाधिक उष्णता परावर्तन" },
      { en: "Brighter light for lower leaves", mr: "खालच्या पानांना अधिक प्रकाश" },
      { en: "Black underside stops weeds", mr: "काळी खालची बाजू तण रोखते" },
      { en: "Reduces plant heat stress", mr: "पिकावरील उष्णतेचा ताण कमी" },
    ],
    crops: ["capsicum", "cabbage", "nursery", "cucumber"],
    microns: [25, 30, 40],
    widths: [3, 4, 5],
    lengths: [400],
    life: { en: "1 season", mr: "१ हंगाम" },
  },
  {
    id: "red-black",
    category: "colour",
    badge: { en: "Yield Booster", mr: "उत्पादन वाढवते" },
    top: "#B8322A", bottom: "#1E1F22",
    name: { en: "Red-Black Mulch", mr: "रेड-ब्लॅक मल्चिंग पेपर" },
    tagline: { en: "Earlier, bigger tomatoes", mr: "लवकर व मोठे टोमॅटो" },
    desc: {
      en: "The red face reflects far-red light back into the canopy, which encourages earlier flowering and larger fruit — especially in tomato and strawberry.",
      mr: "लाल बाजू फार-रेड प्रकाश झाडावर परावर्तित करते, ज्यामुळे लवकर फुलोरा येतो आणि फळे मोठी होतात — विशेषतः टोमॅटो आणि स्ट्रॉबेरीमध्ये.",
    },
    features: [
      { en: "Promotes early flowering", mr: "लवकर फुलोरा" },
      { en: "Larger, uniform fruit", mr: "मोठी आणि एकसारखी फळे" },
      { en: "Warms soil moderately", mr: "जमीन मध्यम उबदार ठेवते" },
      { en: "Black underside stops weeds", mr: "काळी खालची बाजू तण रोखते" },
    ],
    crops: ["tomato", "strawberry", "capsicum"],
    microns: [25, 30],
    widths: [3, 4],
    lengths: [400],
    life: { en: "1 season", mr: "१ हंगाम" },
  },
  {
    id: "yellow-black",
    category: "colour",
    top: "#E8B923", bottom: "#1E1F22",
    name: { en: "Yellow-Black Mulch", mr: "यलो-ब्लॅक मल्चिंग पेपर" },
    tagline: { en: "Natural insect trap", mr: "नैसर्गिक कीड सापळा" },
    desc: {
      en: "Yellow attracts and traps flying insects like whitefly and leaf miners away from the plant — a smart part of integrated pest management for cucurbits.",
      mr: "पिवळा रंग पांढरी माशी आणि पाने पोखरणाऱ्या अळीसारख्या कीटकांना झाडापासून दूर आकर्षित करतो — वेलवर्गीय पिकांसाठी एकात्मिक कीड व्यवस्थापनाचा उत्तम भाग.",
    },
    features: [
      { en: "Attracts & traps whitefly", mr: "पांढरी माशी आकर्षित करून अडकवते" },
      { en: "Reduces pesticide sprays", mr: "कीटकनाशक फवारणी कमी" },
      { en: "Good for cucurbits", mr: "वेलवर्गीय पिकांसाठी उत्तम" },
      { en: "Black underside stops weeds", mr: "काळी खालची बाजू तण रोखते" },
    ],
    crops: ["cucumber", "gourd", "watermelon", "muskmelon"],
    microns: [25, 30],
    widths: [3, 4],
    lengths: [400],
    life: { en: "1 season", mr: "१ हंगाम" },
  },
  {
    id: "perforated",
    category: "special",
    badge: { en: "Labour Saver", mr: "मजुरी वाचवते" },
    top: "#C9CED6", bottom: "#1E1F22", sheen: true, holes: true,
    name: { en: "Pre-Punched Mulch", mr: "छिद्रित (होल्स) मल्चिंग पेपर" },
    tagline: { en: "Holes ready — just plant", mr: "छिद्रे तयार — फक्त लागवड करा" },
    desc: {
      en: "Silver-black film with factory-punched planting holes at your chosen spacing. No manual hole-burning — saves labour and gives perfectly uniform plant spacing.",
      mr: "तुमच्या निवडलेल्या अंतरावर कारखान्यात छिद्रे पाडलेला सिल्व्हर-ब्लॅक पेपर. हाताने छिद्रे पाडण्याची गरज नाही — मजुरी वाचते आणि झाडांमधील अंतर एकसारखे राहते.",
    },
    features: [
      { en: "Custom hole spacing & rows", mr: "हवे तसे छिद्र अंतर आणि ओळी" },
      { en: "Saves 2–3 labour days / acre", mr: "प्रति एकर २–३ दिवसांची मजुरी वाचते" },
      { en: "Clean, uniform holes", mr: "स्वच्छ, एकसारखी छिद्रे" },
      { en: "Repels sucking pests", mr: "रसशोषक कीड दूर ठेवते" },
    ],
    crops: ["onion", "garlic", "strawberry", "chilli", "tomato"],
    microns: [25, 30],
    widths: [3, 4, 5],
    lengths: [400],
    holeSpacing: [30, 45, 60],
    life: { en: "1 season", mr: "१ हंगाम" },
  },
  {
    id: "long-life",
    category: "special",
    top: "#B9BFC8", bottom: "#141517", sheen: true, thick: true,
    name: { en: "Heavy-Duty Orchard Mulch", mr: "हेवी-ड्युटी फळबाग मल्चिंग" },
    tagline: { en: "Built for 2–3 years in orchards", mr: "फळबागेत २–३ वर्षे टिकणारा" },
    desc: {
      en: "Extra-thick, high-UV film designed for perennial crops. Withstands tractor traffic, strong sun and monsoon rains across multiple seasons.",
      mr: "बहुवार्षिक पिकांसाठी बनवलेला अतिजाड, उच्च UV-प्रतिरोधक पेपर. अनेक हंगाम ट्रॅक्टर वाहतूक, कडक ऊन आणि पावसाळा सहन करतो.",
    },
    features: [
      { en: "High-UV, multi-season life", mr: "उच्च UV, अनेक हंगाम टिकतो" },
      { en: "Tear & puncture resistant", mr: "फाटणे व छिद्र पडण्यास प्रतिरोधक" },
      { en: "Wide widths for tree basins", mr: "झाडांच्या आळ्यांसाठी जास्त रुंदी" },
      { en: "Retains moisture in summer", mr: "उन्हाळ्यात ओलावा टिकवतो" },
    ],
    crops: ["banana", "papaya", "pomegranate", "grapes"],
    microns: [50, 75, 100],
    widths: [4, 5, 6],
    lengths: [200, 400],
    life: { en: "2 – 3 years", mr: "२ – ३ वर्षे" },
  },
  {
    id: "transparent",
    category: "special",
    top: "#D8ECEF", bottom: "#D8ECEF", clear: true,
    name: { en: "Solarisation Film", mr: "सोलरायझेशन (पारदर्शक) पेपर" },
    tagline: { en: "Sun-powered soil sterilisation", mr: "सूर्यशक्तीने माती निर्जंतुकीकरण" },
    desc: {
      en: "Clear film that traps solar heat to raise soil temperature, killing soil-borne fungi, nematodes and weed seeds before planting — without chemicals.",
      mr: "पारदर्शक पेपर जो सूर्याची उष्णता अडवून जमिनीचे तापमान वाढवतो आणि लागवडीपूर्वी जमिनीतील बुरशी, सूत्रकृमी व तणांचे बी रसायनांशिवाय नष्ट करतो.",
    },
    features: [
      { en: "Chemical-free soil treatment", mr: "रसायनमुक्त माती प्रक्रिया" },
      { en: "Controls nematodes & fungi", mr: "सूत्रकृमी व बुरशी नियंत्रण" },
      { en: "Ideal before nursery sowing", mr: "रोपवाटिका पेरणीपूर्वी उत्तम" },
      { en: "Kills weed seed bank", mr: "तणांचे बी नष्ट करतो" },
    ],
    crops: ["nursery", "turmeric", "strawberry", "tomato"],
    microns: [25, 50],
    widths: [4, 5, 6],
    lengths: [200, 400],
    life: { en: "4 – 6 weeks use", mr: "४ – ६ आठवडे वापर" },
  },
  {
    id: "bio",
    category: "special",
    badge: { en: "Eco Friendly", mr: "पर्यावरणपूरक" },
    top: "#2F3B2A", bottom: "#2F3B2A", bio: true,
    name: { en: "Biodegradable Mulch", mr: "जैवविघटनशील मल्चिंग पेपर" },
    tagline: { en: "No removal. No plastic waste.", mr: "काढण्याची गरज नाही. प्लास्टिक कचरा नाही." },
    desc: {
      en: "Certified compostable film made from plant-based polymers. After harvest, simply plough it into the soil where it breaks down naturally — saving removal labour.",
      mr: "वनस्पतीजन्य पॉलिमरपासून बनवलेला प्रमाणित कंपोस्टेबल पेपर. काढणीनंतर फक्त नांगरणी करून जमिनीत मिसळा, तो नैसर्गिकरित्या विघटित होतो — काढण्याची मजुरी वाचते.",
    },
    features: [
      { en: "Compostable, plant-based", mr: "कंपोस्टेबल, वनस्पतीजन्य" },
      { en: "No post-harvest removal", mr: "काढणीनंतर काढण्याची गरज नाही" },
      { en: "Zero plastic residue", mr: "प्लास्टिक अवशेष शून्य" },
      { en: "Good for short-cycle crops", mr: "कमी कालावधीच्या पिकांसाठी उत्तम" },
    ],
    crops: ["cucumber", "cabbage", "onion", "gourd"],
    microns: [15, 18, 20],
    widths: [3, 4],
    lengths: [400],
    life: { en: "90 – 120 days", mr: "९० – १२० दिवस" },
  },
];

/* Thickness guide */
const MICRON_GUIDE = [
  { range: "15 – 20", use: { en: "Short crops (≤ 3 months)", mr: "कमी कालावधीची पिके (≤ ३ महिने)" }, ex: ["onion", "cucumber", "cabbage"] },
  { range: "25 – 30", use: { en: "Vegetables (4 – 6 months)", mr: "भाजीपाला (४ – ६ महिने)" }, ex: ["tomato", "chilli", "watermelon"] },
  { range: "40 – 50", use: { en: "Long-duration (8 – 12 months)", mr: "दीर्घ कालावधी (८ – १२ महिने)" }, ex: ["strawberry", "papaya", "turmeric"] },
  { range: "75 – 100", use: { en: "Orchards (2 – 3 years)", mr: "फळबागा (२ – ३ वर्षे)" }, ex: ["banana", "pomegranate", "grapes"] },
];
