export const MOODS = {
  self: { mr: 'मी कोण, असा प्रश्न पडतो', en: 'Who am I?' },
  calm: { mr: 'मन शांत हवे आहे', en: 'I want some calm' },
  sad: { mr: 'मन उदास आहे', en: 'I feel low' },
  lonely: { mr: 'एकटे वाटते', en: 'I feel alone' },
  afraid: { mr: 'भीती वाटते', en: 'I am afraid' },
  angry: { mr: 'राग येतो', en: 'I am angry' },
  loss: { mr: 'कोणाला तरी गमावले आहे', en: 'I have lost someone' },
  failed: { mr: 'अपयश आले आहे', en: 'Something has failed' },
  stuck: { mr: 'कामाला सुरुवात होत नाही', en: 'I cannot get started' },
  choice: { mr: 'काय योग्य ते कळत नाही', en: 'I do not know what is right' },
  people: { mr: 'नाती आणि मैत्री', en: 'Family and friends' },
  money: { mr: 'पैसा आणि हाव', en: 'Money and wanting more' },
  learn: { mr: 'काही शिकायचे आहे', en: 'I want to learn' },
  thanks: { mr: 'आभार मानावेसे वाटतात', en: 'I feel thankful' },
} as const;

export type Mood = keyof typeof MOODS;

export type VerseText = {
  title: string;
  source: string;
  meaning: string;
  who: string;
  words: [string, string][];
  storyTitle: string;
  // A line is either plain narration or [speaker, words].
  story: (string | [string, string])[];
  // The picture the reader can touch: [petal, heading, text] for three to eight petals.
  wheel?: { ask: string; items: [string, string, string][] };
  point: string;
  today: string;
  note?: string;
  more: { label: string; path: string }[];
};

export type Verse = {
  id: string;
  kind: 'mahavakya' | 'subhashita';
  moods: Mood[];
  deva: string[];
  translit: string[];
  mr: VerseText;
  en: VerseText;
};
