'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const STEPS = {
  en: ['water', 'air', 'the sky', 'the worlds of the gandharvas', 'the worlds of the sun', 'the worlds of the moon', 'the worlds of the stars', 'the worlds of the gods', 'the worlds of Indra', 'the worlds of Prajāpati', 'the worlds of brahman'],
  mr: ['पाणी', 'वारा', 'अंतरिक्ष', 'गंधर्वांचे लोक', 'सूर्याचे लोक', 'चंद्राचे लोक', 'नक्षत्रांचे लोक', 'देवांचे लोक', 'इंद्राचे लोक', 'प्रजापतीचे लोक', 'ब्रह्माचे लोक'],
};

export default function AskAgain() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [asked, setAsked] = useState(0);
  const steps = STEPS[mr ? 'mr' : 'en'];
  const last = steps.length - 1;
  const stopped = asked > last;
  const n = asked.toLocaleString(mr ? 'mr-IN-u-nu-deva' : 'en');

  return (
    <figure className="ctw asking">
      <p className="begam-ask">{mr ? 'गार्गींचा प्रश्न पुन्हा पुन्हा विचारा, आणि उत्तरे कुठपर्यंत जातात ते पाहा.' : 'Keep asking Gārgī’s question, and see how far the answers go.'}</p>
      <ol aria-live="polite">
        {steps.slice(0, Math.min(asked, last) + 1).map((s, i) => <li key={s} className={i === asked ? 'asking-now' : undefined}>{s}</li>)}
      </ol>
      {stopped && <p className="asking-stop">{mr ? '‘गार्गी, आता याहून पुढे विचारू नकोस, नाहीतर तुझे मस्तक गळून पडेल!’' : '“Gārgī, do not ask too far, or your head will fall off!”'}</p>}
      <div className="lotus-keys">
        <button type="button" className="lotus-key wheel-key" onClick={() => setAsked(stopped ? 0 : asked + 1)}>
          {stopped ? (mr ? 'पहिल्यापासून विचारा' : 'Start again') : mr ? 'आणि हे कशावर विणलेले आहे?' : 'And what is that woven on?'}
        </button>
      </div>
      <figcaption>{stopped
        ? (mr ? `${n} प्रश्न झाले. पण गार्गी पुढे पुन्हा उभ्या राहणार आहेत.` : `That was ${n} questions. But Gārgī will stand up again.`)
        : (mr ? 'पायऱ्यांचा क्रम बृहदारण्यक उपनिषदातल्या ३.६ या भागाप्रमाणे आहे.' : 'The steps follow Bṛhadāraṇyaka Upaniṣad 3.6.')}</figcaption>
    </figure>
  );
}
