// The Complete Path's final arrangement. The themed journeys, woven together, visit 18 of the 28
// sections; this fills in the rest and sets one order for the whole collection, then gives every
// item inside a section its own short reading. The path is as long as that takes (there is no
// cap), and the WhatsApp daily post follows it.

import type { JourneyStep } from './journeys-data';
import { minutesFor } from './reading-minutes';
import { SECTIONS as SECTIONS_EN } from './data';
import { SECTIONS as SECTIONS_MR } from './data_mr';
import { SECTION_OUTLINE } from './section-outline';

type Lang = 'en' | 'mr';

// Sections the Complete Path does not visit, each given a short orienting line.
const EXTRA_STEPS: Record<string, { why: { en: string; mr: string } }> = {
  '/vedangas/': {
    why: {
      en: 'The six limbs that make the Veda intelligible — sound, ritual, grammar, word-origins, metre and time.',
      mr: 'वेद नीट म्हणता यावेत आणि समजावेत, यासाठी तयार झालेली ही सहा शास्त्रे आहेत.',
    },
  },
  '/upavedas/': {
    why: {
      en: 'Where the Veda meets everyday life: medicine, arms, music and architecture as four applied sciences.',
      mr: 'आरोग्य, युद्धकला, संगीत आणि बांधकाम ही रोजच्या जीवनाची चार शास्त्रे वेदांना जोडलेली मानतात.',
    },
  },
  '/dharmashastra/': {
    why: {
      en: 'How a society was meant to hold together — the law-books of Manu, Yājñavalkya, Nārada and Bṛhaspati.',
      mr: 'समाज कसा चालावा, याचे त्या काळचे नियम मनु, याज्ञवल्क्य, नारद आणि बृहस्पती यांच्या ग्रंथांत आहेत.',
    },
  },
  '/arthashastra/': {
    why: {
      en: 'Statecraft and economics from Kauṭilya — a hard-headed manual that still reads as modern.',
      mr: 'राज्य आणि तिजोरी कशी सांभाळावी, हे कौटिल्य अगदी व्यवहारी भाषेत सांगतात.',
    },
  },
  '/kamashastra/': {
    why: {
      en: 'Kāma as one of the aims of life, and the branch of learning that grew around it.',
      mr: 'काम हाही एक पुरुषार्थ आहे. त्याचा विचार करणारे एक स्वतंत्र शास्त्र कसे वाढले, ते इथे वाचा.',
    },
  },
  '/kavya/': {
    why: {
      en: 'The great forms of Sanskrit literature: epic poem, drama, lyric and tale.',
      mr: 'महाकाव्य, नाटक, खंडकाव्य आणि कथा हे संस्कृत साहित्याचे प्रमुख प्रकार इथे पाहायला मिळतात.',
    },
  },
  '/kavya-poets/': {
    why: {
      en: 'Meet the poets — Kālidāsa, Bāṇa, Daṇḍin, Jayadeva — and what each gave the language.',
      mr: 'कालिदास, बाण, दंडी आणि जयदेव या कवींची ओळख करून घेऊ, आणि प्रत्येकाने भाषेला काय दिले ते पाहू.',
    },
  },
  '/agamas/': {
    why: {
      en: 'The temple and the inner path: the Śaiva, Vaiṣṇava and Śākta scriptures behind ritual and yoga.',
      mr: 'मंदिरातली पूजा आणि योगसाधना ज्यांवर आधारलेली आहे, ते शैव, वैष्णव आणि शाक्त ग्रंथ इथे आहेत.',
    },
  },
  '/tantra-texts/': {
    why: {
      en: 'The books behind the tantric streams, from the Śiva-sūtra to the Kaula tantras.',
      mr: 'शिवसूत्रापासून कौल तंत्रांपर्यंत, तंत्रपरंपरेतले मूळ ग्रंथ इथे वाचता येतात.',
    },
  },
  '/yantra/': {
    why: {
      en: 'Geometry as a deity: how the Śrī Yantra and the maṇḍala turn a diagram into a way of seeing.',
      mr: 'रेषा, त्रिकोण आणि वर्तुळे यांतून देवतेचे ध्यान कसे करतात, हे श्रीयंत्र आणि मंडल यांतून कळते.',
    },
  },
  '/rangoli/': {
    why: {
      en: 'The threshold made sacred — rangoli, kolam, alpana and the living folk geometry of the doorstep.',
      mr: 'दारासमोरची रांगोळी, कोलम आणि अल्पना यांत भूमिती आहे, आणि ती रोज नव्याने काढली जाते.',
    },
  },
  '/parallel/': {
    why: {
      en: 'The Jain, Buddhist and Sikh canons — parallel streams that grew alongside the Vedic one.',
      mr: 'जैन, बौद्ध आणि शीख परंपरांचे स्वतःचे ग्रंथ आहेत. वैदिक परंपरेच्या शेजारीच त्या वाढल्या.',
    },
  },
  '/modern/': {
    why: {
      en: 'Where it leads: the reformers and thinkers who carried these ideas into the modern age.',
      mr: 'हे सगळे विचार आधुनिक काळात आणणारे सुधारक आणि विचारवंत यांची ओळख शेवटी होते.',
    },
  },
};

// Final order. A path that is not in EXTRA_STEPS is taken from the woven themed journeys.
const ORDER: string[] = [
  '/shruti-smriti/',
  '/vedas/',
  '/upanishads/',
  '/upanishads/isha/',
  '/gita/',
  '/subhashita/',
  '/lifestyle/',
  '/darshanas/',
  '/darshanas/nyaya/',
  '/darshanas/sankhya/',
  '/darshanas/yoga/',
  '/darshanas/vedanta/',
  '/vedanta-schools/',
  '/nastika-darshanas/',
  '/language-philosophy/',
  '/itihasa/',
  '/itihasa/ramayana/',
  '/itihasa/mahabharata/',
  '/puranas/',
  '/dharmashastra/',
  '/arthashastra/',
  '/kamashastra/',
  '/kavya/',
  '/kavya-poets/',
  '/bhakti/',
  '/agamas/',
  '/tantra-texts/',
  '/yantra/',
  '/rangoli/',
  '/sciences/',
  '/living-knowledge/zero/',
  '/living-knowledge/eclipses/',
  '/vedangas/',
  '/vedangas/jyotisha/',
  '/living-knowledge/panini-grammar/',
  '/living-knowledge/charaka-medicine/',
  '/upavedas/',
  '/upavedas/ayurveda/',
  '/parallel/',
  '/marathi-sants/',
  '/marathi-sants/jnaneshwar/',
  '/marathi-sants/namdev/',
  '/marathi-sants/tukaram/',
  '/marathi-sants/ramdas/',
  '/modern/',
];



// Sections whose items are not separate pages, so there is nothing to add after their overview.
const NO_ITEM_PAGES = new Set(['vedas', 'shruti-smriti']);

export function completePathSteps(chained: JourneyStep[], lang: Lang): JourneyStep[] {
  const base = new Map(chained.map((s) => [s.path, s]));
  const sections = lang === 'mr' ? SECTIONS_MR : SECTIONS_EN;
  const outline = SECTION_OUTLINE[lang];

  const curated = ORDER.map((path): JourneyStep => {
    const existing = base.get(path);
    if (existing) return existing;
    const extra = EXTRA_STEPS[path];
    const section = sections.find((s) => s.id === path.split('/')[1]);
    if (!extra || !section) throw new Error(`complete path: no data for ${path}`);
    return { path, title: section.title, why: extra.why[lang], minutes: minutesFor(path) };
  });

  // Every item of a section gets its own step, placed after the last curated step of that section.
  const sectionOf = (s: JourneyStep) => s.path.split('/')[1];
  const lastIndex = new Map<string, number>();
  curated.forEach((s, i) => lastIndex.set(sectionOf(s), i));
  const have = new Set(curated.map((s) => s.path));

  const steps: JourneyStep[] = [];
  curated.forEach((step, i) => {
    steps.push(step);
    const sid = sectionOf(step);
    if (lastIndex.get(sid) !== i || NO_ITEM_PAGES.has(sid)) return;
    for (const item of outline[sid] ?? []) {
      const path = `/${sid}/${item.id}/`;
      if (have.has(path)) continue;
      const sectionTitle = sections.find((x) => x.id === sid)?.title ?? sid;
      const why = lang === 'mr' ? `${sectionTitle}: ${item.epithet}.` : `${sectionTitle} — ${item.epithet}.`;
      steps.push({ path, title: item.title, why, minutes: minutesFor(path) });
    }
  });

  // A step added to a themed journey later is kept (at the end) rather than silently dropped.
  const placed = new Set(steps.map((s) => s.path));
  return [...steps, ...chained.filter((s) => !placed.has(s.path))];
}
