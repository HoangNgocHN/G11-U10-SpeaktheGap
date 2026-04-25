// Data module - Student Book Page 113: "U Minh Thuong - A unique national park"
// 25 gaps based on color highlights: Nouns (red), Adjectives (purple), Verbs (yellow)

const FULL_TRANSCRIPT = "U Minh Thuong National Park is located in An Bien, An Minh, and Vinh Thuan districts of Kien Giang Province, about 60 km south of Rach Gia city centre. This place is considered one of the most important sites for ecosystem conservation in the Mekong River Delta. It attracts tourists not only with its wild and beautiful scenery, but also with its rare and rich biodiversity. U Minh Thuong National Park covers a large area of freshwater wetlands, including mangrove forests. Its central part is surrounded by waterways with a series of gates, which are used to manage the water level.";

// Vocab pools (for MCQ distractors)
const NOUN_POOL = [
  "districts", "south", "sites", "ecosystem", "conservation", "tourists",
  "scenery", "biodiversity", "wetlands", "forests", "part", "waterways",
  "a series of gates", "water level"
];

const ADJ_POOL = ["important", "wild", "rare", "central"];

const VERB_POOL = [
  "located", "considered", "attracts", "covers", "including",
  "surrounded", "manage"
];

// 25 gaps = 14 Nouns + 4 Adjectives + 7 Verbs
const GAPS = [
  // --- Sentence 1: U Minh Thuong National Park is located in An Bien, An Minh,
  //                 and Vinh Thuan districts of Kien Giang Province, about 60 km
  //                 south of Rach Gia city centre.
  { before: "U Minh Thuong National Park is", answer: "located", after: "in An Bien, An Minh, and Vinh Thuan districts of Kien Giang Province.", type: "verb" },
  { before: "U Minh Thuong National Park is located in An Bien, An Minh, and Vinh Thuan", answer: "districts", after: "of Kien Giang Province.", type: "noun" },
  { before: "About 60 kilometres", answer: "south", after: "of Rach Gia city centre.", type: "noun" },

  // --- Sentence 2: This place is considered one of the most important sites
  //                 for ecosystem conservation in the Mekong River Delta.
  { before: "This place is", answer: "considered", after: "one of the most important sites for ecosystem conservation.", type: "verb" },
  { before: "This place is considered one of the most", answer: "important", after: "sites for ecosystem conservation.", type: "adj" },
  { before: "This place is considered one of the most important", answer: "sites", after: "for ecosystem conservation.", type: "noun" },
  { before: "Sites for", answer: "ecosystem", after: "conservation in the Mekong River Delta.", type: "noun" },
  { before: "Sites for ecosystem", answer: "conservation", after: "in the Mekong River Delta.", type: "noun" },

  // --- Sentence 3: It attracts tourists not only with its wild and beautiful
  //                 scenery, but also with its rare and rich biodiversity.
  { before: "It", answer: "attracts", after: "tourists not only with its wild and beautiful scenery.", type: "verb" },
  { before: "It attracts", answer: "tourists", after: "not only with its wild and beautiful scenery.", type: "noun" },
  { before: "It attracts tourists not only with its", answer: "wild", after: "and beautiful scenery.", type: "adj" },
  { before: "It attracts tourists not only with its wild and beautiful", answer: "scenery", after: ", but also with its rare and rich biodiversity.", type: "noun" },
  { before: "But also with its", answer: "rare", after: "and rich biodiversity.", type: "adj" },
  { before: "But also with its rare and rich", answer: "biodiversity", after: ".", type: "noun" },

  // --- Sentence 4: U Minh Thuong National Park covers a large area of freshwater
  //                 wetlands, including mangrove forests.
  { before: "U Minh Thuong National Park", answer: "covers", after: "a large area of freshwater wetlands.", type: "verb" },
  { before: "U Minh Thuong National Park covers a large area of freshwater", answer: "wetlands", after: ", including mangrove forests.", type: "noun" },
  { before: "It covers a large area of freshwater wetlands,", answer: "including", after: "mangrove forests.", type: "verb" },
  { before: "Including mangrove", answer: "forests", after: ".", type: "noun" },

  // --- Sentence 5: Its central part is surrounded by waterways with a series
  //                 of gates, which are used to manage the water level.
  { before: "Its", answer: "central", after: "part is surrounded by waterways.", type: "adj" },
  { before: "Its central", answer: "part", after: "is surrounded by waterways.", type: "noun" },
  { before: "Its central part is", answer: "surrounded", after: "by waterways with a series of gates.", type: "verb" },
  { before: "Its central part is surrounded by", answer: "waterways", after: "with a series of gates.", type: "noun" },
  { before: "Surrounded by waterways with", answer: "a series of gates", after: ", which are used to manage the water level.", type: "noun", alt: ["series of gates"] },
  { before: "Which are used to", answer: "manage", after: "the water level.", type: "verb" },
  { before: "Used to manage the", answer: "water level", after: ".", type: "noun" }
];

// Helper: get pool by gap type
function poolForType(type) {
  if (type === 'noun') return NOUN_POOL;
  if (type === 'adj') return ADJ_POOL;
  return VERB_POOL;
}

// Helper: generate MCQ options for a gap (4 for noun/verb, 4 for adj since pool now has 4)
function buildOptions(gap) {
  const pool = poolForType(gap.type);
  const distractorCount = 3;
  const others = pool.filter(w => w !== gap.answer);
  const shuffled = others.slice().sort(() => Math.random() - 0.5);
  const distractors = shuffled.slice(0, distractorCount);
  return [gap.answer].concat(distractors).sort(() => Math.random() - 0.5);
}
