'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };
type Stage = { id: string; chapters: number; who: Text; note: Text };

// The chain of abridgements told in Kāmasūtra 1.1. Vātsyāyana's 36 chapters are the only version that survives.
const STAGES: Stage[] = [
  {
    id: 'nandin', chapters: 1000,
    who: { en: 'Nandin', mr: 'नंदी' },
    note: {
      en: 'Śiva’s attendant separates kāma from Prajāpati’s vast teaching on the three aims of life. This is a sacred beginning, not a date in history.',
      mr: 'प्रजापतीने धर्म, अर्थ आणि काम यांवर एक अफाट ग्रंथ सांगितला. त्यातला कामाचा भाग शिवाचा सेवक नंदी याने वेगळा काढला. ही परंपरेतली कथा आहे, इतिहासातली तारीख नव्हे.',
    },
  },
  {
    id: 'shvetaketu', chapters: 500,
    who: { en: 'Śvetaketu', mr: 'श्वेतकेतू' },
    note: {
      en: 'Uddālaka’s son cuts it to half. The same name belongs to the pupil in the Chāndogya Upaniṣad who is taught “tat tvam asi”.',
      mr: 'उद्दालकांच्या या मुलाने ग्रंथ निम्म्यावर आणला. छांदोग्य उपनिषदात ‘तत्त्वमसि’ हा उपदेश ऐकणाऱ्या शिष्याचे नावही हेच.',
    },
  },
  {
    id: 'babhravya', chapters: 150,
    who: { en: 'Bābhravya', mr: 'बाभ्रव्य' },
    note: {
      en: 'A scholar of Pañcāla arranges the subject in seven parts. Specialists then write on one part each. Dattaka does so at the request of the courtesans of Pāṭaliputra.',
      mr: 'पांचाल देशातल्या या पंडितांनी विषयाचे सात भाग पाडले. पुढे एकेका भागावर एकेका जाणकाराने लिहिले. पाटलिपुत्रच्या गणिकांच्या विनंतीवरून दत्तकांनी त्यांच्याविषयीचा भाग लिहिला.',
    },
  },
  {
    id: 'vatsyayana', chapters: 36,
    who: { en: 'Vātsyāyana', mr: 'वात्स्यायन' },
    note: {
      en: 'The single parts were too narrow and Bābhravya’s book too long to study. So Vātsyāyana put the whole subject into one small book. It is the one we still have.',
      mr: 'सुटे ग्रंथ एकेका भागापुरतेच होते, आणि बाभ्रव्यांचा ग्रंथ अभ्यासायला फार मोठा. म्हणून वात्स्यायनांनी सगळा विषय एका छोट्या ग्रंथात आणला. आज आपल्या हाती आहे तो हाच.',
    },
  },
];

export default function ShrinkingBook() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(STAGES.length - 1);
  const stage = STAGES[selected];
  const num = (n: number) => n.toLocaleString(mr ? 'mr-IN' : 'en-IN');

  return (
    <figure className="wheel">
      <div className="shrink" role="group" aria-label={mr ? 'एक टप्पा निवडा' : 'Choose a stage'}>
        {STAGES.map((s, i) => (
          <button key={s.id} type="button" className="shrink-row" aria-pressed={i === selected} onClick={() => setSelected(i)}>
            <span className="shrink-who">{s.who[lang]}</span>
            <span className="shrink-bar"><i style={{ width: `${s.chapters / 10}%` }} /></span>
            <span className="shrink-num">{num(s.chapters)}</span>
          </button>
        ))}
      </div>
      <div className="wheel-panel shrink-panel" aria-live="polite">
        <h3>{stage.who[lang]} <span>{mr ? `${num(stage.chapters)} अध्याय` : `${num(stage.chapters)} chapters`}</span></h3>
        <p>{stage.note[lang]}</p>
      </div>
      <figcaption>
        {mr
          ? 'कामसूत्राच्या पहिल्याच अध्यायात ही परंपरा सांगितली आहे. वात्स्यायनांच्या आधीचे ग्रंथ आज उपलब्ध नाहीत, त्यामुळे त्यांचे आकडे पडताळून पाहता येत नाहीत.'
          : 'This is the story the Kāmasūtra tells in its own first chapter. The books before Vātsyāyana’s are lost, so their numbers cannot be checked.'}
      </figcaption>
    </figure>
  );
}
