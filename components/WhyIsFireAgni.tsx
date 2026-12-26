'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { word: ['agra + nī', 'अग्र + नी'], en: ['The one in front', 'He leads the way', 'Agni goes ahead of the others: agraṇī, “leader”. At every sacrifice he is brought forward first.'],
    mr: ['सगळ्यांच्या पुढे', 'जो पुढे चालतो', 'अग्नी सगळ्यांच्या पुढे असतो: अग्रणी. प्रत्येक यज्ञात आधी त्यालाच पुढे आणतात.'] },
  { word: ['aṅga + nī', 'अंग + नी'], en: ['The one who swallows', 'He makes it part of himself', 'Whatever fire touches becomes fire. It turns everything it leans on into its own limb, aṅga.'],
    mr: ['सामावून घेणारा', 'जो सगळ्याला आपले अंग बनवतो', 'आग ज्याला लागते ते आगच होते. ज्याच्याकडे झुकते त्याला ती आपले अंग बनवून टाकते.'] },
  { word: ['a + knopana', 'अ + क्नोपन'], en: ['The one who dries', 'He makes nothing wet', 'So says the teacher Sthaulāṣṭhīvi. Water wets, fire does not. Quite right, but does a word come about like that?'],
    mr: ['कोरडे करणारा', 'जो भिजवत नाही', 'हे मत आचार्य स्थौलाष्ठीवींचे. पाणी भिजवते, आग भिजवत नाही. खरेच की! पण शब्द असा तयार होतो का?'] },
  { word: ['i + añj/dah + nī', 'इ + अञ्ज्/दह् + नी'], en: ['Three verbs', 'Go, shine or burn, lead', 'Śākapūṇi takes one sound from each of three verbs: a, g, ni. Clever! Perhaps a little too clever.'],
    mr: ['तीन क्रियापदे', 'जाणे, उजळणे किंवा जाळणे, नेणे', 'शाकपूणी तीन क्रियापदांतून एकेक अक्षर घेतात: अ, ग, नि. युक्ती छान आहे, पण जरा ओढूनताणून केलेली वाटते.'] },
  { word: ['ignis · ugnis · ogn’', 'इग्निस · उग्निस · अगोन्य'], en: ['And today?', 'Relatives far away', 'In Latin fire is ignis, in Lithuanian ugnis, in Russian ogon’. The word is older than Sanskrit itself. Yāska could not know that.'],
    mr: ['आणि आज?', 'दूरदेशीचे नातेवाईक', 'लॅटिनमध्ये आग म्हणजे इग्निस, लिथुएनियनमध्ये उग्निस, रशियनमध्ये अगोन्य. म्हणजे हा शब्द संस्कृतहूनही जुना! हे यास्कांना कळणे शक्यच नव्हते.'] },
];

export default function WhyIsFireAgni() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg agni-svg" viewBox="0 0 260 220" aria-hidden="true">
          <path className="agni-log" d="M70 176l120-16M70 160l120 16" />
          <path className="agni-flame" d="M130 26c8 40 52 56 44 100-4 24-24 38-44 38s-42-14-44-40c-2-26 18-32 22-56 10 8 12 16 12 24 12-16 16-36 10-66z" />
          <path className="agni-core" d="M130 92c4 18 20 26 18 46-2 12-10 20-18 20s-18-8-18-20c0-10 8-14 10-24 4 4 6 8 6 12 4-8 6-18 2-34z" />
          <g key={selected}>
            <text className="agni-name" x="130" y="146">{mr ? 'अग्नी' : 'agni'}</text>
            <text className="agni-word" x="130" y="207">{item.word[mr ? 1 : 0]}</text>
          </g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'अग्नीला ‘अग्नी’ का म्हणतात? यास्कांकडे एक नाही, अनेक उत्तरे आहेत. तुम्हाला कोणते पटते?' : 'Why is fire called agni? Yāska offers several answers. Which one convinces you?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'उत्तर निवडा' : 'Choose an explanation'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel agni-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="agni-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पहिली चार उत्तरे निरुक्त ७.१४ मधली. शेवटचे भाषांच्या आधुनिक तुलनेतून आलेले.'
          : 'The first four are in Nirukta 7.14. The last comes from modern comparison of languages.'}
      </figcaption>
    </figure>
  );
}
