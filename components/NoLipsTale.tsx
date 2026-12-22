'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const LIP_SOUND = /[पफबभमpbm]/i;
// Conjuncts and vowel signs must stay in one element or the browser draws them apart.
const SYLLABLE = /(?:\p{L}्)*\p{L}\p{M}*|[\s\S]/gu;

const SAMPLES: { name: Text; line: Text; note: Text }[] = [
  {
    name: { en: 'Mantragupta’s opening', mr: 'मंत्रगुप्ताची सुरुवात' },
    line: { en: 'rājādhirājanandana, nagarandhragatasya te gatiṃ jñāsyann ahaṃ ca gataḥ kadācit kaliṅgān', mr: 'राजाधिराजनन्दन, नगरन्ध्रगतस्य ते गतिं ज्ञास्यन्नहं च गतः कदाचित्कलिङ्गान्' },
    note: { en: '“Prince, you had vanished into a cleft in the mountain. Wanting to learn what became of you, I too set out, and one day I came to Kaliṅga.”', mr: '“राजपुत्रा, तू डोंगराच्या कपारीत दिसेनासा झालास. तुझे काय झाले ते शोधत मीही निघालो, आणि एके दिवशी कलिंग देशात पोहोचलो.”' },
  },
  {
    name: { en: 'An easy line', mr: 'सोपी ओळ' },
    line: { en: 'The night is cold and the road is long', mr: 'आई, जरा चहा दे ना' },
    note: { en: 'Say it aloud and watch in a mirror: your lips never touch each other.', mr: 'आरशासमोर मोठ्याने म्हणून पाहा. ओठ एकमेकांना लागतच नाहीत.' },
  },
  {
    name: { en: 'A painful line', mr: 'दुखणारी ओळ' },
    line: { en: 'My beloved bit my lip', mr: 'माझ्या प्रियेने माझे ओठ चावले' },
    note: { en: 'He can hardly say even what is wrong with him!', mr: 'काय झाले, हेसुद्धा त्याला सांगता येत नाही!' },
  },
];

export default function NoLipsTale() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [sample, setSample] = useState<number | null>(0);
  const [typed, setTyped] = useState('');
  const line = sample === null ? typed : SAMPLES[sample].line[lang];
  const letters = line.normalize('NFC').match(SYLLABLE) ?? [];
  const hits = letters.join('').match(/[पफबभमpbm]/gi)?.length ?? 0;
  const hurt = hits > 0;
  const count = mr ? String(hits).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(hits);

  return (
    <figure className="wheel no-lips">
      <div className="lotus">
        <svg className={`wheel-svg lips-svg${hurt ? ' is-hurt' : ''}`} viewBox="0 0 320 240" aria-hidden="true">
          {hurt ? (
            <>
              <path className="lips-shape" d="M50 124 C84 92 122 82 142 88 C152 91 156 97 160 97 C164 97 168 91 178 88 C198 82 236 92 270 124 C240 162 198 174 160 174 C122 174 80 162 50 124 Z" />
              <path className="lips-line" d="M50 124 C100 132 126 126 160 130 C194 126 220 132 270 124" />
              <path className="lips-ache" d="M160 62 V38 M104 68 L92 46 M216 68 L228 46 M64 88 L44 72 M256 88 L276 72" />
            </>
          ) : (
            <>
              <path className="lips-shape" d="M50 124 C84 78 122 66 142 72 C152 75 156 82 160 82 C164 82 168 75 178 72 C198 66 236 78 270 124 C240 176 198 192 160 192 C122 192 80 176 50 124 Z" />
              <path className="lips-mouth" d="M72 124 C108 98 212 98 248 124 C212 162 108 162 72 124 Z" />
              <path className="lips-line" d="M102 110 C130 118 190 118 218 110" />
            </>
          )}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'नमुना ओळी' : 'Sample lines'}>
            {SAMPLES.map((s, i) => (
              <button key={s.name.en} type="button" className="lotus-key wheel-key" aria-pressed={i === sample} onClick={() => setSample(i)}>
                {s.name[lang]}
              </button>
            ))}
          </div>
          <label className="cipher-label" htmlFor="lips-line">{mr ? 'किंवा तुमची ओळ लिहा. ओठ मिटू द्यायचे नाहीत!' : 'Or write a line of your own. Your lips must not meet!'}</label>
          <input id="lips-line" className="cipher-input" maxLength={70} autoComplete="off" spellCheck={false} value={typed} placeholder={mr ? 'इथे लिहा' : 'Write here'} onFocus={() => typed && setSample(null)} onChange={(e) => { setTyped(e.target.value); setSample(null); }} />
          <div className="wheel-panel lips-panel" aria-live="polite">
            <p className="lips-letters">{letters.length ? letters.map((ch, i) => (LIP_SOUND.test(ch) ? <mark key={i}>{ch}</mark> : ch)) : '…'}</p>
            <h3>
              {hurt
                ? mr ? `आई गं! ओठ ${count} वेळा मिटले` : `Ouch! The lips met ${count} ${hits === 1 ? 'time' : 'times'}`
                : mr ? 'ओठ एकदाही मिटले नाहीत' : 'The lips never met'}
            </h3>
            {sample !== null && <p className="lips-note">{SAMPLES[sample].note[lang]}</p>}
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'प, फ, ब, भ, म ही पाच अक्षरे ओठ मिटल्याशिवाय म्हणता येत नाहीत. इंग्रजीत लिहिले तर इथे p, b, m मोजले जातात.'
          : 'Sanskrit has five letters for which the lips must close: pa, pha, ba, bha, ma. This page counts them, and p, b and m in English.'}
      </figcaption>
    </figure>
  );
}
