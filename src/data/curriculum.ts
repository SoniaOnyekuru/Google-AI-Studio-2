import {
  DialogueScenario,
  FillBlankExercise,
  GrammarRule,
  PhraseItem,
  SituationCategory,
  TranslationExercise,
  WordDistinction,
} from '../types/french';

export const SITUATIONS: SituationCategory[] = [
  {
    id: 'greetings',
    title: 'Greetings and introductions',
    subtitle: 'Polite openers, closings, and confirming you understand',
    imagePath: '/src/assets/images/french_greetings_scene_1795467336533.jpg',
    imageAlt: 'Parisian corner bakery entrance with burgundy woodwork and limestone facade',
    tip: 'Always start an interaction with "Bonjour !" before asking a question in France.',
  },
  {
    id: 'dining',
    title: 'Restaurants and cafés',
    subtitle: 'Ordering coffee or pastries, asking for the menu, and finding a place to eat',
    imagePath: '/src/assets/images/french_dining_scene_1795467337079.jpg',
    imageAlt: 'Parisian café table with a flaky croissant, espresso cup, and linen napkin',
    tip: 'Use "Je voudrais" ("I would like") instead of "Je veux" ("I want"), and "la carte" for the full menu.',
  },
  {
    id: 'shopping',
    title: 'Shopping',
    subtitle: 'Paying by card, reacting to items you like, and getting someone’s attention',
    imagePath: '/src/assets/images/french_shopping_scene_1795467338289.jpg',
    imageAlt: 'Cozy Parisian neighborhood bookshop with wooden shelves and sunlit window',
    tip: '"On" is the everyday spoken word for "we", and "Je" shortens to "J\'" before a vowel sound.',
  },
  {
    id: 'transport',
    title: 'Transport and directions',
    subtitle: 'Buying tickets, finding the station, and understanding departure updates',
    imagePath: '/src/assets/images/french_transport_scene_1795467337451.jpg',
    imageAlt: 'Sunlit Parisian train station hall with stone arches and platform',
    tip: 'Use "billet" for trains and events; use "ticket" for the metro or bus.',
  },
  {
    id: 'everyday',
    title: 'Everyday conversations',
    subtitle: 'Quick verb-free replies, walking, arriving, and asking someone to wait',
    imagePath: '/src/assets/images/french_everyday_scene_1795468307329.jpg',
    imageAlt: 'Two friends chatting outside a Parisian street corner café in warm morning light',
    tip: 'Everyday French often drops extra words for speed and uses no separate word for "-ing".',
  },
];

export const PHRASES: PhraseItem[] = [
  // 1. Greetings and introductions
  {
    id: 'gr-bonjour',
    situationId: 'greetings',
    french: 'Bonjour !',
    english: 'Hello!',
    pronunciation: 'bohn-zhoor',
    note: 'Standard greeting; always say this before asking a question or entering a shop in France.',
    patternTag: 'Polite Essential',
    keywords: ['hi', 'hey', 'good morning', 'good afternoon', 'greeting', 'greet', 'enter', 'polite'],
  },
  {
    id: 'gr-merci',
    situationId: 'greetings',
    french: 'Merci !',
    english: 'Thank you!',
    pronunciation: 'mehr-see',
    note: 'Essential polite closing whenever someone serves you, hands you an item, or gives directions.',
    patternTag: 'Polite Essential',
    keywords: ['thanks', 'thank', 'polite', 'grateful', 'appreciate'],
  },
  {
    id: 'gr-je-comprends',
    situationId: 'greetings',
    french: 'Je comprends.',
    english: 'I understand.',
    pronunciation: 'zhuh kohm-prahn',
    structureSummary: 'Subject (Je) + Verb (comprends). No object needed.',
    structureTokens: [
      { text: 'Je', role: 'subject', label: 'Subject' },
      { text: 'comprends.', role: 'verb', label: 'Verb' },
    ],
    note: 'Used to let someone know you follow what they are saying. Follows Subject (Je) + Verb (comprends) with no object needed.',
    patternTag: 'Subject + Verb',
    keywords: ['understand', 'got it', 'clear', 'follow', 'makes sense'],
  },

  // 2. Restaurants and cafés
  {
    id: 'di-je-voudrais-cafe',
    situationId: 'dining',
    french: 'Je voudrais un café.',
    english: 'I would like a coffee.',
    pronunciation: 'zhuh voo-dray uhn ka-fay',
    structureSummary: 'Subject (Je) + Verb (voudrais) + Object (un café).',
    structureTokens: [
      { text: 'Je', role: 'subject', label: 'Subject' },
      { text: 'voudrais', role: 'verb', label: 'Verb' },
      { text: 'un café.', role: 'object', label: 'Object' },
    ],
    note: 'Use Je voudrais ("I would like") instead of Je veux ("I want") to sound polite rather than demanding when ordering.',
    patternTag: 'Standard Order',
    keywords: ['coffee', 'espresso', 'drink', 'order', 'cafe', 'bistro', 'would like', 'want'],
  },
  {
    id: 'di-un-cafe-svp',
    situationId: 'dining',
    french: "Un café, s'il vous plaît !",
    english: 'A coffee, please!',
    pronunciation: 'uhn ka-fay, seel voo play',
    structureTokens: [
      { text: 'Un café,', role: 'object', label: 'Object' },
      { text: "s'il vous plaît !", role: 'polite', label: 'Polite Closer' },
    ],
    note: 'A fast conversational shortcut at a counter or table: it drops the verb ("would like") and keeps only the object and "please".',
    patternTag: 'Verb-Free Shortcut',
    keywords: ['coffee', 'please', 'order', 'counter', 'cafe', 'shortcut', 'drink'],
  },
  {
    id: 'di-vous-avez-croissant',
    situationId: 'dining',
    french: 'Vous avez un croissant ?',
    english: 'Do you have a croissant?',
    pronunciation: 'voo za-vay uhn krwah-sahn',
    structureSummary: 'Subject (Vous) + Verb (avez) + Object (un croissant).',
    structureTokens: [
      { text: 'Vous', role: 'subject', label: 'Subject' },
      { text: 'avez', role: 'verb', label: 'Verb' },
      { text: 'un croissant ?', role: 'object', label: 'Object' },
    ],
    note: 'Turns a standard Subject + Verb + Object statement into a question simply by raising your voice at the end.',
    patternTag: 'Rising-Voice Question',
    keywords: ['croissant', 'bakery', 'pastry', 'breakfast', 'food', 'have', 'question'],
  },
  {
    id: 'di-avez-vous-carte',
    situationId: 'dining',
    french: 'Avez-vous la carte ?',
    english: 'Do you have the menu?',
    pronunciation: 'a-vay voo la kart',
    structureSummary: 'Verb (Avez) - Subject (vous) + Object (la carte).',
    structureTokens: [
      { text: 'Avez', role: 'verb', label: 'Verb' },
      { text: 'vous', role: 'subject', label: 'Subject' },
      { text: 'la carte ?', role: 'object', label: 'Object' },
    ],
    note: 'Flips the verb and subject to form a polite question. Use la carte for the full menu (le menu usually refers to a fixed-price set meal).',
    patternTag: 'Verb-Subject Flip',
    keywords: ['menu', 'food', 'restaurant', 'eat', 'dinner', 'lunch', 'carte'],
  },
  {
    id: 'di-vous-recommandez',
    situationId: 'dining',
    french: 'Vous recommandez la spécialité.',
    english: 'You recommend the specialty.',
    pronunciation: 'voo ruh-koh-mahn-day la spay-syah-lee-tay',
    structureSummary: 'Subject (Vous) + Verb (recommandez) + Object (la spécialité).',
    structureTokens: [
      { text: 'Vous', role: 'subject', label: 'Subject' },
      { text: 'recommandez', role: 'verb', label: 'Verb' },
      { text: 'la spécialité.', role: 'object', label: 'Object' },
    ],
    note: 'Follows standard Subject + Verb + Object order; raise your voice at the end if asking a waiter whether they recommend the house specialty.',
    patternTag: 'Standard Order',
    keywords: ['recommend', 'suggestion', 'specialty', 'special', 'dish', 'waiter', 'food'],
  },
  {
    id: 'di-ou-puis-je-trouver',
    situationId: 'dining',
    french: 'Où puis-je trouver un restaurant ?',
    english: 'Where can I find a restaurant?',
    pronunciation: 'oo pweezh troo-vay uhn reh-stoh-rahn',
    structureSummary: 'Question (Où) + Verb-Subject (puis-je) + Verb (trouver) + Object (un restaurant).',
    structureTokens: [
      { text: 'Où', role: 'question', label: 'Question' },
      { text: 'puis-je', role: 'verb', label: 'Verb-Subject' },
      { text: 'trouver', role: 'verb', label: 'Verb' },
      { text: 'un restaurant ?', role: 'object', label: 'Object' },
    ],
    note: 'Polite way to ask for dining suggestions. Use un ("a") when looking for any restaurant, and le ("the") when looking for a specific one.',
    patternTag: 'Question + Flip',
    keywords: ['restaurant', 'eat', 'dinner', 'lunch', 'where', 'find', 'hungry', 'dining'],
  },

  // 3. Shopping
  {
    id: 'sh-on-paye-par-carte',
    situationId: 'shopping',
    french: 'On paye par carte.',
    english: 'We are paying by card.',
    pronunciation: 'ohn pay par kart',
    structureSummary: 'Subject (On) + Verb (paye) + Method (par carte).',
    structureTokens: [
      { text: 'On', role: 'subject', label: 'Subject (We)' },
      { text: 'paye', role: 'verb', label: 'Verb' },
      { text: 'par carte.', role: 'method', label: 'Method' },
    ],
    note: 'Used at the till when ready to pay. "On" is the everyday word for "we", and "On paye" means both "We pay" and "We are paying" without an extra "-ing" word.',
    patternTag: 'No Separate -ing',
    keywords: ['pay', 'paying', 'card', 'credit', 'debit', 'checkout', 'bill', 'till'],
  },
  {
    id: 'sh-jadore-le-livre',
    situationId: 'shopping',
    french: "J'adore le livre.",
    english: 'I love the book.',
    pronunciation: 'zha-dor luh leevr',
    structureSummary: "Subject (J') + Verb (adore) + Object (le livre).",
    structureTokens: [
      { text: "J'", role: 'subject', label: 'Subject (Shortened)' },
      { text: 'adore', role: 'verb', label: 'Verb' },
      { text: 'le livre.', role: 'object', label: 'Object' },
    ],
    note: 'Used when browsing a shop and reacting to something you like. Je ("I") shortens to J\' before a word starting with a vowel sound.',
    patternTag: "Vowel Shortening (J')",
    keywords: ['love', 'like', 'book', 'bookshop', 'store', 'browse', 'gift'],
  },
  {
    id: 'sh-regardez',
    situationId: 'shopping',
    french: 'Regardez !',
    english: 'Look!',
    pronunciation: 'ruh-gar-day',
    structureSummary: 'Verb (Regardez) only. Direct command.',
    structureTokens: [{ text: 'Regardez !', role: 'verb', label: 'Verb (Command)' }],
    note: 'Used to point out an item in a shop window or display. It is a direct single-verb command with the subject ("you") hidden in the verb ending.',
    patternTag: 'Direct Command',
    keywords: ['look', 'see', 'watch', 'point', 'window', 'check'],
  },

  // 4. Transport and directions
  {
    id: 'tr-je-voudrais-billet',
    situationId: 'transport',
    french: "Je voudrais un billet, s'il vous plaît.",
    english: 'I would like a ticket, please.',
    pronunciation: 'zhuh voo-dray uhn bee-yay, seel voo play',
    structureSummary: 'Subject (Je) + Verb (voudrais) + Object (un billet).',
    structureTokens: [
      { text: 'Je', role: 'subject', label: 'Subject' },
      { text: 'voudrais', role: 'verb', label: 'Verb' },
      { text: 'un billet,', role: 'object', label: 'Object' },
      { text: "s'il vous plaît.", role: 'polite', label: 'Polite Closer' },
    ],
    note: 'Polite request at a station ticket desk. Use billet for trains and events; use ticket for the metro or bus.',
    patternTag: 'Standard Order',
    keywords: ['ticket', 'train', 'pass', 'buy', 'desk', 'please', 'would like', 'travel'],
  },
  {
    id: 'tr-prenez-un-ticket',
    situationId: 'transport',
    french: 'Prenez un ticket.',
    english: 'Take a ticket.',
    pronunciation: 'pruh-nay uhn tee-kay',
    structureSummary: 'Verb (Prenez) + Object (un ticket).',
    structureTokens: [
      { text: 'Prenez', role: 'verb', label: 'Verb (You hidden)' },
      { text: 'un ticket.', role: 'object', label: 'Object' },
    ],
    note: 'A direct instruction you may hear at a metro or bus dispenser where the subject ("you") is hidden inside the verb ending.',
    patternTag: 'Direct Command',
    keywords: ['take', 'ticket', 'metro', 'subway', 'bus', 'machine', 'pass'],
  },
  {
    id: 'tr-ou-est-la-gare',
    situationId: 'transport',
    french: 'Où est la gare ?',
    english: 'Where is the train station?',
    pronunciation: 'oo ay la gar',
    structureSummary: 'Question (Où) + Verb (est) + Subject (la gare).',
    structureTokens: [
      { text: 'Où', role: 'question', label: 'Question' },
      { text: 'est', role: 'verb', label: 'Verb' },
      { text: 'la gare ?', role: 'subject', label: 'Subject' },
    ],
    note: 'Essential for asking directions to a main train station (la gare). Use le métro when looking for the city subway.',
    patternTag: 'Question Pattern',
    keywords: ['where', 'train', 'station', 'directions', 'lost', 'subway', 'metro'],
  },
  {
    id: 'tr-le-train-part',
    situationId: 'transport',
    french: 'Le train part.',
    english: 'The train is leaving.',
    pronunciation: 'luh trahn par',
    structureSummary: 'Subject (Le train) + Verb (part).',
    structureTokens: [
      { text: 'Le train', role: 'subject', label: 'Subject' },
      { text: 'part.', role: 'verb', label: 'Verb' },
    ],
    note: 'Used on the platform when a train is departing right now. French has no separate "is" before an action, so Le train part means both "leaves" and "is leaving".',
    patternTag: 'No Separate -ing',
    keywords: ['train', 'leaving', 'departing', 'departure', 'platform', 'hurry'],
  },

  // 5. Everyday conversations
  {
    id: 'ev-pas-de-probleme',
    situationId: 'everyday',
    french: 'Pas de problème !',
    english: 'No problem!',
    pronunciation: 'pah duh proh-blem',
    note: 'Casual conversational shorthand with no verb, used to reassure someone or respond warmly to "Merci !".',
    patternTag: 'Verb-Free Shortcut',
    keywords: ['no problem', 'okay', 'sure', 'fine', 'welcome', 'worry', 'sorry'],
  },
  {
    id: 'ev-je-marche',
    situationId: 'everyday',
    french: 'Je marche.',
    english: 'I am walking.',
    pronunciation: 'zhuh marsh',
    structureSummary: 'Subject (Je) + Verb (marche). No object needed.',
    structureTokens: [
      { text: 'Je', role: 'subject', label: 'Subject' },
      { text: 'marche.', role: 'verb', label: 'Verb' },
    ],
    note: 'A quick everyday shortcut that drops the object when the action stands alone. Means both "I walk" and "I am walking" without a separate "-ing" word.',
    patternTag: 'No Separate -ing',
    keywords: ['walk', 'walking', 'on foot', 'stroll', 'move'],
  },
  {
    id: 'ev-on-arrive',
    situationId: 'everyday',
    french: 'On arrive !',
    english: 'We are arriving!',
    pronunciation: 'ohn a-reev',
    structureSummary: 'Subject (On) + Verb (arrive).',
    structureTokens: [
      { text: 'On', role: 'subject', label: 'Subject (We)' },
      { text: 'arrive !', role: 'verb', label: 'Verb' },
    ],
    note: 'Used in everyday speech when getting close to a destination or meeting someone. "On" is the standard spoken word for "we".',
    patternTag: 'No Separate -ing',
    keywords: ['arrive', 'arriving', 'coming', 'almost there', 'here', 'meeting'],
  },
  {
    id: 'ev-attendez-ici',
    situationId: 'everyday',
    french: 'Attendez ici.',
    english: 'Wait here.',
    pronunciation: 'a-tahn-day ee-see',
    structureSummary: 'Verb (Attendez) + Location (ici). Direct command.',
    structureTokens: [
      { text: 'Attendez', role: 'verb', label: 'Verb (You hidden)' },
      { text: 'ici.', role: 'location', label: 'Location' },
    ],
    note: 'Direct instruction to a companion or group: starts straight with the verb (hiding "you") followed by the location (ici).',
    patternTag: 'Direct Command',
    keywords: ['wait', 'stay', 'here', 'stop', 'hold on'],
  },
];

export const CORE_GRAMMAR_RULES: GrammarRule[] = [
  {
    id: 'standard-order',
    number: '01',
    title: 'Standard Sentence Order',
    summary:
      'French and English follow the same basic word order: Subject (Doer) + Verb (Action) + Object (Thing).',
    keyTakeaway:
      'If you already know what to put first, middle, and last in English, you can build polite French sentences in the exact same order.',
    examples: [
      {
        french: 'Je voudrais un café.',
        english: 'I would like a coffee.',
        pronunciation: 'zhuh voo-dray uhn ka-fay',
        explanation: 'Subject (Je) + Verb (voudrais) + Object (un café).',
        tokens: [
          { text: 'Je', role: 'subject', label: 'Subject (Doer)' },
          { text: 'voudrais', role: 'verb', label: 'Verb (Action)' },
          { text: 'un café.', role: 'object', label: 'Object (Thing)' },
        ],
      },
      {
        french: 'Vous recommandez la spécialité.',
        english: 'You recommend the specialty.',
        pronunciation: 'voo ruh-koh-mahn-day la spay-syah-lee-tay',
        explanation: 'Subject (Vous) + Verb (recommandez) + Object (la spécialité).',
        tokens: [
          { text: 'Vous', role: 'subject', label: 'Subject (Doer)' },
          { text: 'recommandez', role: 'verb', label: 'Verb (Action)' },
          { text: 'la spécialité.', role: 'object', label: 'Object (Thing)' },
        ],
      },
    ],
  },
  {
    id: 'everyday-shortcuts',
    number: '02',
    title: 'Three Everyday Shortcuts',
    summary:
      'In real life, French frequently drops parts of the sentence for speed and natural rhythm.',
    keyTakeaway:
      'Drop the verb at a busy counter, drop the object when an action stands alone, or start directly with the verb when giving instructions.',
    examples: [
      {
        french: "Un café, s'il vous plaît !",
        english: 'A coffee, please!',
        pronunciation: 'uhn ka-fay, seel voo play',
        explanation: 'Drops the verb ("would like") for speed — only the object + polite closer remain.',
        tokens: [
          { text: 'Un café,', role: 'object', label: 'Object Only' },
          { text: "s'il vous plaît !", role: 'polite', label: 'Polite Closer' },
        ],
      },
      {
        french: 'Je marche.',
        english: 'I am walking.',
        pronunciation: 'zhuh marsh',
        explanation: 'Drops the object when the action stands on its own.',
        tokens: [
          { text: 'Je', role: 'subject', label: 'Subject' },
          { text: 'marche.', role: 'verb', label: 'Verb (No object)' },
        ],
      },
      {
        french: 'Prenez un ticket.',
        english: 'Take a ticket.',
        pronunciation: 'pruh-nay uhn tee-kay',
        explanation: 'Hides the subject ("you") inside the verb ending for a direct instruction.',
        tokens: [
          { text: 'Prenez', role: 'verb', label: 'Verb (Command)' },
          { text: 'un ticket.', role: 'object', label: 'Object' },
        ],
      },
    ],
  },
  {
    id: 'no-ing-word',
    number: '03',
    title: 'No Separate "-ing" Word',
    summary:
      'French does not use a separate word for "am," "is," or "are" before an action verb.',
    keyTakeaway:
      'One present-tense verb covers both the general action and what is happening right now.',
    examples: [
      {
        french: 'On paye par carte.',
        english: 'We pay / We are paying by card.',
        pronunciation: 'ohn pay par kart',
        explanation: 'On paye means both "We pay" and "We are paying".',
        tokens: [
          { text: 'On', role: 'subject', label: 'Subject (We)' },
          { text: 'paye', role: 'verb', label: 'Verb (pay / paying)' },
          { text: 'par carte.', role: 'method', label: 'Method' },
        ],
      },
      {
        french: 'Le train part.',
        english: 'The train leaves / The train is leaving.',
        pronunciation: 'luh trahn par',
        explanation: 'No extra "is" needed between Le train and part.',
        tokens: [
          { text: 'Le train', role: 'subject', label: 'Subject' },
          { text: 'part.', role: 'verb', label: 'Verb' },
        ],
      },
    ],
  },
  {
    id: 'questions-and-contractions',
    number: '04',
    title: "Questions & Vowel Shortening (J')",
    summary:
      'Ask questions either by raising your voice at the end or flipping the verb and subject — and shorten Je to J\' before vowel sounds.',
    keyTakeaway:
      'Both "Vous avez... ?" and "Avez-vous... ?" are clear and useful; flipping Verb-Subject sounds extra polite.',
    examples: [
      {
        french: 'Vous avez un croissant ?',
        english: 'Do you have a croissant?',
        pronunciation: 'voo za-vay uhn krwah-sahn',
        explanation: 'Keeps Subject + Verb order and turns it into a question with rising intonation.',
        tokens: [
          { text: 'Vous', role: 'subject', label: 'Subject' },
          { text: 'avez', role: 'verb', label: 'Verb' },
          { text: 'un croissant ?', role: 'object', label: 'Object' },
        ],
      },
      {
        french: 'Avez-vous la carte ?',
        english: 'Do you have the menu?',
        pronunciation: 'a-vay voo la kart',
        explanation: 'Flips Verb + Subject (Avez-vous) for a polite restaurant question.',
        tokens: [
          { text: 'Avez', role: 'verb', label: 'Verb' },
          { text: 'vous', role: 'subject', label: 'Subject' },
          { text: 'la carte ?', role: 'object', label: 'Object' },
        ],
      },
      {
        french: "J'adore le livre.",
        english: 'I love the book.',
        pronunciation: 'zha-dor luh leevr',
        explanation: 'Je ("I") shortens to J\' because adore starts with a vowel sound.',
        tokens: [
          { text: "J'", role: 'subject', label: 'Shortened Je' },
          { text: 'adore', role: 'verb', label: 'Verb (Vowel start)' },
          { text: 'le livre.', role: 'object', label: 'Object' },
        ],
      },
    ],
  },
];

export const WORD_DISTINCTIONS: WordDistinction[] = [
  {
    id: 'voudrais-vs-veux',
    pair: 'Je voudrais vs. Je veux',
    explanation:
      'Always choose "Je voudrais" ("I would like") when ordering or buying tickets; "Je veux" ("I want") sounds abrupt or demanding.',
    examples: [
      { french: 'Je voudrais un café.', english: 'I would like a coffee. (Polite)' },
      { french: "Je voudrais un billet, s'il vous plaît.", english: 'I would like a ticket, please.' },
    ],
  },
  {
    id: 'carte-vs-menu',
    pair: 'la carte vs. le menu',
    explanation:
      'Ask for "la carte" when you want the full restaurant menu. "Le menu" usually refers to a fixed-price set meal.',
    examples: [
      { french: 'Avez-vous la carte ?', english: 'Do you have the full menu?' },
    ],
  },
  {
    id: 'billet-vs-ticket',
    pair: 'un billet vs. un ticket',
    explanation:
      'Use "billet" for trains and events, and "ticket" for the city metro or bus.',
    examples: [
      { french: "Je voudrais un billet, s'il vous plaît.", english: 'Train / event ticket' },
      { french: 'Prenez un ticket.', english: 'Metro / bus ticket' },
    ],
  },
  {
    id: 'un-vs-le-and-gare-vs-metro',
    pair: 'un vs. le & la gare vs. le métro',
    explanation:
      'Use "un" ("a") when looking for any restaurant and "le" ("the") for a specific one. "La gare" is a main train station; "le métro" is the city subway.',
    examples: [
      { french: 'Où puis-je trouver un restaurant ?', english: 'Where can I find a restaurant? (any)' },
      { french: 'Où est la gare ?', english: 'Where is the train station?' },
    ],
  },
];

export const DIALOGUE_SCENARIOS: DialogueScenario[] = [
  {
    id: 'cafe-dialogue',
    situationId: 'dining',
    title: 'At the Café',
    description:
      'Step into a French café, greet the waiter politely, ask for the menu, order coffee and a croissant, and pay by card.',
    turns: [
      {
        id: 'cafe-1',
        speaker: 'you',
        speakerLabel: 'You (Customer)',
        french: 'Bonjour ! Avez-vous la carte ?',
        english: 'Hello! Do you have the menu?',
        pronunciation: 'bohn-zhoor ! a-vay voo la kart ?',
        note: 'Start with Bonjour ! before asking, and use Verb-Subject flip (Avez-vous) + la carte for the full menu.',
        choices: [
          {
            id: 'c1-a',
            french: 'Bonjour ! Avez-vous la carte ?',
            english: 'Hello! Do you have the menu?',
            pronunciation: 'bohn-zhoor ! a-vay voo la kart ?',
            isCorrect: true,
            feedback:
              'Spot on! You greeted with "Bonjour !" first and used "la carte" for the full menu.',
          },
          {
            id: 'c1-b',
            french: 'Je veux le menu.',
            english: 'I want the set meal.',
            pronunciation: 'zhuh vuh luh muh-noo',
            isCorrect: false,
            feedback:
              'Too abrupt, and missing "Bonjour !". Also, "la carte" asks for the full menu rather than a fixed set meal.',
          },
          {
            id: 'c1-c',
            french: 'Pas de problème !',
            english: 'No problem!',
            pronunciation: 'pah duh proh-blem',
            isCorrect: false,
            feedback:
              '"Pas de problème !" is a polite reply, not a way to greet and ask for the menu.',
          },
        ],
      },
      {
        id: 'cafe-2',
        speaker: 'local',
        speakerLabel: 'Waiter',
        french: 'Oui, voilà. Je recommande la spécialité.',
        english: 'Yes, here you go. I recommend the specialty.',
        pronunciation: 'wee, vwah-la. zhuh ruh-koh-mahnd la spay-syah-lee-tay.',
        note: 'Notice standard Subject + Verb + Object order: Je + recommande + la spécialité.',
      },
      {
        id: 'cafe-3',
        speaker: 'you',
        speakerLabel: 'You (Customer)',
        french: "Je voudrais un café et un croissant, s'il vous plaît.",
        english: 'I would like a coffee and a croissant, please.',
        pronunciation: 'zhuh voo-dray uhn ka-fay ay uhn krwah-sahn, seel voo play',
        note: 'Uses Subject (Je) + Verb (voudrais) + Object (un café et un croissant) + polite closing.',
        choices: [
          {
            id: 'c3-a',
            french: 'Je veux un café.',
            english: 'I want a coffee.',
            pronunciation: 'zhuh vuh uhn ka-fay',
            isCorrect: false,
            feedback:
              'Avoid "Je veux" ("I want") when ordering — it sounds demanding. Use "Je voudrais" instead.',
          },
          {
            id: 'c3-b',
            french: "Je voudrais un café et un croissant, s'il vous plaît.",
            english: 'I would like a coffee and a croissant, please.',
            pronunciation: 'zhuh voo-dray uhn ka-fay ay uhn krwah-sahn, seel voo play',
            isCorrect: true,
            feedback:
              'Polite and clear! "Je voudrais" + your items + "s\'il vous plaît" is ideal at a café.',
          },
          {
            id: 'c3-c',
            french: 'Où est la gare ?',
            english: 'Where is the train station?',
            pronunciation: 'oo ay la gar ?',
            isCorrect: false,
            feedback:
              'That asks for the train station rather than placing your café order.',
          },
        ],
      },
      {
        id: 'cafe-4',
        speaker: 'you',
        speakerLabel: 'You (Customer)',
        french: 'On paye par carte.',
        english: 'We are paying by card.',
        pronunciation: 'ohn pay par kart',
        note: 'Everyday "On" for "we" + present verb "paye" (no separate "-ing" word needed).',
        choices: [
          {
            id: 'c4-a',
            french: 'On paye par carte.',
            english: 'We are paying by card.',
            pronunciation: 'ohn pay par kart',
            isCorrect: true,
            feedback:
              'Natural everyday French! "On paye" covers both "We pay" and "We are paying".',
          },
          {
            id: 'c4-b',
            french: 'Prenez un ticket.',
            english: 'Take a ticket.',
            pronunciation: 'pruh-nay uhn tee-kay',
            isCorrect: false,
            feedback:
              'That is a transport command ("Take a ticket"), not how you say you are paying by card.',
          },
          {
            id: 'c4-c',
            french: 'Je marche.',
            english: 'I am walking.',
            pronunciation: 'zhuh marsh',
            isCorrect: false,
            feedback:
              '"Je marche" means "I am walking". To pay by card, use "On paye par carte."',
          },
        ],
      },
    ],
  },
  {
    id: 'station-dialogue',
    situationId: 'transport',
    title: 'At the Train Station',
    description:
      'Ask where the station is, buy a train ticket politely, and follow platform instructions.',
    turns: [
      {
        id: 'st-1',
        speaker: 'you',
        speakerLabel: 'You (Traveller)',
        french: 'Bonjour ! Où est la gare ?',
        english: 'Hello! Where is the train station?',
        pronunciation: 'bohn-zhoor ! oo ay la gar ?',
        note: 'Greeting first ("Bonjour !") + Question (Où) + Verb (est) + Subject (la gare).',
        choices: [
          {
            id: 'st1-a',
            french: 'Bonjour ! Où est la gare ?',
            english: 'Hello! Where is the train station?',
            pronunciation: 'bohn-zhoor ! oo ay la gar ?',
            isCorrect: true,
            feedback:
              'Great! Always begin with "Bonjour !" and use "la gare" for the main train station.',
          },
          {
            id: 'st1-b',
            french: 'Le train part.',
            english: 'The train is leaving.',
            pronunciation: 'luh trahn par',
            isCorrect: false,
            feedback:
              'That states that the train is leaving rather than asking where the station is.',
          },
          {
            id: 'st1-c',
            french: 'Où puis-je trouver un restaurant ?',
            english: 'Where can I find a restaurant?',
            pronunciation: 'oo pweezh troo-vay uhn reh-stoh-rahn ?',
            isCorrect: false,
            feedback:
              'That asks for a restaurant instead of the main train station ("la gare").',
          },
        ],
      },
      {
        id: 'st-2',
        speaker: 'local',
        speakerLabel: 'Ticket Desk',
        french: 'Bonjour ! Prenez un ticket.',
        english: 'Hello! Take a ticket.',
        pronunciation: 'bohn-zhoor ! pruh-nay uhn tee-kay.',
        note: 'Direct command: "Prenez" hides the subject ("you") inside the verb ending.',
      },
      {
        id: 'st-3',
        speaker: 'you',
        speakerLabel: 'You (Traveller)',
        french: "Je voudrais un billet, s'il vous plaît.",
        english: 'I would like a ticket, please.',
        pronunciation: 'zhuh voo-dray uhn bee-yay, seel voo play',
        note: 'Use "un billet" for train tickets.',
        choices: [
          {
            id: 'st3-a',
            french: "Je voudrais un billet, s'il vous plaît.",
            english: 'I would like a ticket, please.',
            pronunciation: 'zhuh voo-dray uhn bee-yay, seel voo play',
            isCorrect: true,
            feedback:
              'Well done! "Je voudrais" is polite and "un billet" is the right word for a train ticket.',
          },
          {
            id: 'st3-b',
            french: 'Attendez ici.',
            english: 'Wait here.',
            pronunciation: 'a-tahn-day ee-see',
            isCorrect: false,
            feedback:
              '"Attendez ici." is a direct command telling someone to wait, not a ticket request.',
          },
          {
            id: 'st3-c',
            french: 'Je comprends.',
            english: 'I understand.',
            pronunciation: 'zhuh kohm-prahn',
            isCorrect: false,
            feedback:
              '"Je comprends" means "I understand" — here you want to politely ask for a train ticket.',
          },
        ],
      },
      {
        id: 'st-4',
        speaker: 'local',
        speakerLabel: 'Ticket Desk',
        french: 'Voilà. Attendez ici, le train part.',
        english: 'Here you go. Wait here, the train is leaving.',
        pronunciation: 'vwah-la. a-tahn-day ee-see, luh trahn par.',
      },
      {
        id: 'st-5',
        speaker: 'you',
        speakerLabel: 'You (Traveller)',
        french: 'Je comprends. Merci !',
        english: 'I understand. Thank you!',
        pronunciation: 'zhuh kohm-prahn. mehr-see !',
        choices: [
          {
            id: 'st5-a',
            french: 'Je comprends. Merci !',
            english: 'I understand. Thank you!',
            pronunciation: 'zhuh kohm-prahn. mehr-see !',
            isCorrect: true,
            feedback: 'Polite and natural! Subject + Verb ("Je comprends") + closing ("Merci !").',
          },
          {
            id: 'st5-b',
            french: 'On arrive !',
            english: 'We are arriving!',
            pronunciation: 'ohn a-reev !',
            isCorrect: false,
            feedback: 'You have not arrived yet — "Je comprends. Merci !" fits the desk exchange.',
          },
        ],
      },
    ],
  },
  {
    id: 'bookshop-dialogue',
    situationId: 'shopping',
    title: 'At the Bookshop',
    description:
      "Greet the shopkeeper, share what you like using J', and pay by card.",
    turns: [
      {
        id: 'bk-1',
        speaker: 'you',
        speakerLabel: 'You (Shopper)',
        french: "Bonjour ! J'adore le livre.",
        english: 'Hello! I love the book.',
        pronunciation: 'bohn-zhoor ! zha-dor luh leevr.',
        note: "Je shortens to J' before adore because adore starts with a vowel sound.",
        choices: [
          {
            id: 'bk1-a',
            french: "Bonjour ! J'adore le livre.",
            english: 'Hello! I love the book.',
            pronunciation: 'bohn-zhoor ! zha-dor luh leevr.',
            isCorrect: true,
            feedback:
              "Exactly right! Greet with Bonjour ! and shorten Je to J' before adore.",
          },
          {
            id: 'bk1-b',
            french: 'Je adore le livre.',
            english: 'I love the book.',
            pronunciation: 'zhuh a-dor luh leevr',
            isCorrect: false,
            feedback:
              'Almost — remember to shorten "Je" to "J\'" before a vowel sound ("J\'adore"), and start with "Bonjour !".',
          },
        ],
      },
      {
        id: 'bk-2',
        speaker: 'local',
        speakerLabel: 'Bookseller',
        french: 'Merci ! Pas de problème.',
        english: 'Thank you! No problem.',
        pronunciation: 'mehr-see ! pah duh proh-blem.',
      },
      {
        id: 'bk-3',
        speaker: 'you',
        speakerLabel: 'You (Shopper)',
        french: 'On paye par carte. Merci !',
        english: 'We are paying by card. Thank you!',
        pronunciation: 'ohn pay par kart. mehr-see !',
        choices: [
          {
            id: 'bk3-a',
            french: 'On paye par carte. Merci !',
            english: 'We are paying by card. Thank you!',
            pronunciation: 'ohn pay par kart. mehr-see !',
            isCorrect: true,
            feedback: 'Clear and polite — "On paye par carte" + "Merci !" finishes the purchase smoothly.',
          },
          {
            id: 'bk3-b',
            french: 'Regardez !',
            english: 'Look!',
            pronunciation: 'ruh-gar-day !',
            isCorrect: false,
            feedback: '"Regardez !" is a command meaning "Look!", not how you ask to pay by card.',
          },
        ],
      },
    ],
  },
];

export const TRANSLATION_EXERCISES: TranslationExercise[] = [
  {
    id: 'tr-ex-1',
    situationId: 'dining',
    direction: 'en-to-fr',
    prompt: 'I would like a coffee.',
    contextHint: 'Choose the polite standard-order request.',
    audioText: 'Je voudrais un café.',
    options: [
      {
        id: 'a',
        text: 'Je voudrais un café.',
        pronunciation: 'zhuh voo-dray uhn ka-fay',
        isCorrect: true,
      },
      {
        id: 'b',
        text: 'Je veux un café.',
        pronunciation: 'zhuh vuh uhn ka-fay',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'Vous avez un croissant ?',
        pronunciation: 'voo za-vay uhn krwah-sahn',
        isCorrect: false,
      },
    ],
    explanation:
      'Use "Je voudrais" ("I would like") instead of "Je veux" ("I want") so your request sounds polite rather than demanding.',
  },
  {
    id: 'tr-ex-2',
    situationId: 'dining',
    direction: 'en-to-fr',
    prompt: 'Do you have the menu?',
    contextHint: 'Asking a waiter politely for the full menu.',
    audioText: 'Avez-vous la carte ?',
    options: [
      {
        id: 'a',
        text: 'Avez-vous le menu ?',
        pronunciation: 'a-vay voo luh muh-noo',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Avez-vous la carte ?',
        pronunciation: 'a-vay voo la kart',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Vous recommandez la spécialité.',
        pronunciation: 'voo ruh-koh-mahn-day la spay-syah-lee-tay',
        isCorrect: false,
      },
    ],
    explanation:
      'Use "la carte" for the full menu ("le menu" usually refers to a fixed-price set meal), and flip Verb-Subject ("Avez-vous") for politeness.',
  },
  {
    id: 'tr-ex-3',
    situationId: 'transport',
    direction: 'en-to-fr',
    prompt: 'Where is the train station?',
    contextHint: 'Looking for the main rail station.',
    audioText: 'Où est la gare ?',
    options: [
      {
        id: 'a',
        text: 'Où est le métro ?',
        pronunciation: 'oo ay luh may-troh',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Où est la gare ?',
        pronunciation: 'oo ay la gar',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Le train part.',
        pronunciation: 'luh trahn par',
        isCorrect: false,
      },
    ],
    explanation:
      '"La gare" is a main train station, whereas "le métro" is the city subway.',
  },
  {
    id: 'tr-ex-4',
    situationId: 'shopping',
    direction: 'en-to-fr',
    prompt: 'We are paying by card.',
    contextHint: 'Remember: "On" is everyday "we", and French has no separate word for "are".',
    audioText: 'On paye par carte.',
    options: [
      {
        id: 'a',
        text: 'On paye par carte.',
        pronunciation: 'ohn pay par kart',
        isCorrect: true,
      },
      {
        id: 'b',
        text: 'Avez-vous la carte ?',
        pronunciation: 'a-vay voo la kart',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'Prenez un ticket.',
        pronunciation: 'pruh-nay uhn tee-kay',
        isCorrect: false,
      },
    ],
    explanation:
      '"On" is the everyday word for "we", and "On paye" covers both "We pay" and "We are paying" without needing a separate word for "are".',
  },
  {
    id: 'tr-ex-5',
    situationId: 'everyday',
    direction: 'en-to-fr',
    prompt: 'No problem!',
    contextHint: 'Casual conversational shorthand with no verb.',
    audioText: 'Pas de problème !',
    options: [
      {
        id: 'a',
        text: 'Je comprends.',
        pronunciation: 'zhuh kohm-prahn',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Pas de problème !',
        pronunciation: 'pah duh proh-blem',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Merci !',
        pronunciation: 'mehr-see',
        isCorrect: false,
      },
    ],
    explanation:
      '"Pas de problème !" is a quick, verb-free everyday shortcut meaning "No problem!".',
  },
  {
    id: 'tr-ex-6',
    situationId: 'transport',
    direction: 'en-to-fr',
    prompt: 'Take a ticket.',
    contextHint: 'A direct instruction for the metro or bus where "you" is hidden in the verb.',
    audioText: 'Prenez un ticket.',
    options: [
      {
        id: 'a',
        text: 'Attendez ici.',
        pronunciation: 'a-tahn-day ee-see',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Prenez un ticket.',
        pronunciation: 'pruh-nay uhn tee-kay',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'On arrive !',
        pronunciation: 'ohn a-reev',
        isCorrect: false,
      },
    ],
    explanation:
      '"Prenez un ticket." is a direct command where the subject ("you") is hidden inside the verb ending, and "ticket" is used for the metro or bus.',
  },
  {
    id: 'tr-ex-7',
    situationId: 'dining',
    direction: 'en-to-fr',
    prompt: 'Where can I find a restaurant?',
    contextHint: 'Looking for any restaurant nearby (not one specific place).',
    audioText: 'Où puis-je trouver un restaurant ?',
    options: [
      {
        id: 'a',
        text: 'Où puis-je trouver un restaurant ?',
        pronunciation: 'oo pweezh troo-vay uhn reh-stoh-rahn',
        isCorrect: true,
      },
      {
        id: 'b',
        text: 'Où puis-je trouver le restaurant ?',
        pronunciation: 'oo pweezh troo-vay luh reh-stoh-rahn',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'Vous avez un croissant ?',
        pronunciation: 'voo za-vay uhn krwah-sahn',
        isCorrect: false,
      },
    ],
    explanation:
      'Use "un" ("a") when looking for any restaurant, and "le" ("the") when looking for a specific one.',
  },
  {
    id: 'tr-ex-8',
    situationId: 'shopping',
    direction: 'en-to-fr',
    prompt: 'I love the book.',
    contextHint: 'Watch how "Je" behaves before a vowel sound.',
    audioText: "J'adore le livre.",
    options: [
      {
        id: 'a',
        text: 'Je adore le livre.',
        pronunciation: 'zhuh a-dor luh leevr',
        isCorrect: false,
      },
      {
        id: 'b',
        text: "J'adore le livre.",
        pronunciation: 'zha-dor luh leevr',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Regardez !',
        pronunciation: 'ruh-gar-day',
        isCorrect: false,
      },
    ],
    explanation:
      'Je ("I") shortens to J\' before a word starting with a vowel sound, giving "J\'adore le livre."',
  },
];

export const FILL_BLANK_EXERCISES: FillBlankExercise[] = [
  {
    id: 'fb-1',
    situationId: 'dining',
    focusArea: 'Polite Verb Choice',
    englishPrompt: 'I would like a coffee.',
    beforeBlank: 'Je ',
    afterBlank: ' un café.',
    correctAnswer: 'voudrais',
    fullFrench: 'Je voudrais un café.',
    pronunciation: 'zhuh voo-dray uhn ka-fay',
    options: ['voudrais', 'veux', 'comprends'],
    explanation:
      'Subject (Je) + Verb (voudrais) + Object (un café). "Je voudrais" sounds polite, whereas "Je veux" sounds demanding.',
  },
  {
    id: 'fb-2',
    situationId: 'dining',
    focusArea: 'Verb-Subject Flip (Question)',
    englishPrompt: 'Do you have the menu?',
    beforeBlank: '',
    afterBlank: '-vous la carte ?',
    correctAnswer: 'Avez',
    fullFrench: 'Avez-vous la carte ?',
    pronunciation: 'a-vay voo la kart',
    options: ['Avez', 'Vous', 'Prenez'],
    explanation:
      'To form a polite question, flip the verb and subject: Verb (Avez) - Subject (vous) + Object (la carte).',
  },
  {
    id: 'fb-3',
    situationId: 'dining',
    focusArea: 'Full Menu vs. Set Meal',
    englishPrompt: 'Do you have the menu?',
    beforeBlank: 'Avez-vous ',
    afterBlank: ' ?',
    correctAnswer: 'la carte',
    fullFrench: 'Avez-vous la carte ?',
    pronunciation: 'a-vay voo la kart',
    options: ['la carte', 'le menu', 'un billet'],
    explanation:
      'Use "la carte" when asking for the full menu; "le menu" usually refers to a fixed-price set meal.',
  },
  {
    id: 'fb-4',
    situationId: 'transport',
    focusArea: 'Train vs. Metro Ticket',
    englishPrompt: 'I would like a (train) ticket, please.',
    beforeBlank: 'Je voudrais un ',
    afterBlank: ", s'il vous plaît.",
    correctAnswer: 'billet',
    fullFrench: "Je voudrais un billet, s'il vous plaît.",
    pronunciation: 'zhuh voo-dray uhn bee-yay, seel voo play',
    options: ['billet', 'ticket', 'café'],
    explanation:
      'Use "billet" for trains and events, and "ticket" for the metro or bus.',
  },
  {
    id: 'fb-5',
    situationId: 'transport',
    focusArea: 'Direct Command (Hidden Subject)',
    englishPrompt: 'Take a (metro) ticket.',
    beforeBlank: '',
    afterBlank: ' un ticket.',
    correctAnswer: 'Prenez',
    fullFrench: 'Prenez un ticket.',
    pronunciation: 'pruh-nay uhn tee-kay',
    options: ['Prenez', 'Vous prenez', 'Attendez'],
    explanation:
      'Direct commands start directly with the verb ("Prenez"), hiding the subject ("you") inside the verb ending.',
  },
  {
    id: 'fb-6',
    situationId: 'everyday',
    focusArea: 'Command + Location Position',
    englishPrompt: 'Wait here.',
    beforeBlank: 'Attendez ',
    afterBlank: '.',
    correctAnswer: 'ici',
    fullFrench: 'Attendez ici.',
    pronunciation: 'a-tahn-day ee-see',
    options: ['ici', 'vous', 'part'],
    explanation:
      'Direct command structure: Verb (Attendez) + Location (ici).',
  },
  {
    id: 'fb-7',
    situationId: 'shopping',
    focusArea: 'Everyday "We" + No "-ing"',
    englishPrompt: 'We are paying by card.',
    beforeBlank: '',
    afterBlank: ' paye par carte.',
    correctAnswer: 'On',
    fullFrench: 'On paye par carte.',
    pronunciation: 'ohn pay par kart',
    options: ['On', 'Je', 'Vous'],
    explanation:
      '"On" is the standard everyday word for "we" in spoken French, and "On paye" covers both "We pay" and "We are paying".',
  },
  {
    id: 'fb-8',
    situationId: 'shopping',
    focusArea: "Vowel Shortening (J')",
    englishPrompt: 'I love the book.',
    beforeBlank: '',
    afterBlank: 'adore le livre.',
    correctAnswer: "J'",
    fullFrench: "J'adore le livre.",
    pronunciation: 'zha-dor luh leevr',
    options: ["J'", 'Je ', 'On '],
    explanation:
      'Je ("I") shortens to J\' before a word starting with a vowel sound like "adore".',
  },
  {
    id: 'fb-9',
    situationId: 'dining',
    focusArea: 'Question + Verb-Subject Flip',
    englishPrompt: 'Where can I find a restaurant?',
    beforeBlank: 'Où ',
    afterBlank: ' trouver un restaurant ?',
    correctAnswer: 'puis-je',
    fullFrench: 'Où puis-je trouver un restaurant ?',
    pronunciation: 'oo pweezh troo-vay uhn reh-stoh-rahn',
    options: ['puis-je', 'je puis', 'avez-vous'],
    explanation:
      'Structure: Question (Où) + Verb-Subject (puis-je) + Verb (trouver) + Object (un restaurant).',
  },
  {
    id: 'fb-10',
    situationId: 'greetings',
    focusArea: 'Action Without an Object',
    englishPrompt: 'I understand.',
    beforeBlank: 'Je ',
    afterBlank: '.',
    correctAnswer: 'comprends',
    fullFrench: 'Je comprends.',
    pronunciation: 'zhuh kohm-prahn',
    options: ['comprends', 'voudrais', 'recommandez'],
    explanation:
      'Subject (Je) + Verb (comprends). No object is needed when the action stands alone.',
  },
];
