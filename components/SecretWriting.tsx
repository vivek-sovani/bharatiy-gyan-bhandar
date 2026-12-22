'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

// Mūladevīya letter pairs as tabulated from the Jayamaṅgalā on Kāmasūtra 1.3.
const PAIRS = ['अक', 'खग', 'घङ', 'चट', 'तप', 'ञण', 'नम', 'रष', 'लस', 'यश'];
const SWAP = new Map(PAIRS.flatMap(([a, b]) => [[a, b], [b, a]] as [string, string][]));
const SIGN = /[\u093A-\u094F\u0962\u0963]/;

const SAMPLES: { word: string; means: Text }[] = [
  { word: 'नमस्ते', means: { en: 'Greetings', mr: 'नमस्ते' } },
  { word: 'उद्या भेटू', means: { en: 'See you tomorrow', mr: 'उद्या भेटू' } },
  { word: 'मला विसरू नको', means: { en: 'Do not forget me', mr: 'मला विसरू नको' } },
];

// अ cannot carry a vowel sign, so a क that has one is left as it is; decoding stays exact.
const swapLetters = (text: string) => {
  const chars = [...text];
  return chars.map((c, i) => (c === 'क' && SIGN.test(chars[i + 1] ?? '') ? c : SWAP.get(c) ?? c)).join('');
};

export default function SecretWriting() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [message, setMessage] = useState(SAMPLES[0].word);
  const used = new Set([...message, ...swapLetters(message)]);

  return (
    <figure className="wheel cipher">
      <div className="lotus">
        <div>
          <p className="cipher-cap">{mr ? 'या अक्षरांची अदलाबदल करा' : 'Swap these letters with each other'}</p>
          <div className="cipher-pairs">
            {PAIRS.map(([a, b]) => (
              <span key={a} className={used.has(a) && used.has(b) ? 'cipher-pair is-on' : 'cipher-pair'}>
                <b lang="sa">{a}</b><i aria-hidden="true">↔</i><b lang="sa">{b}</b>
              </span>
            ))}
          </div>
        </div>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'नमुना निरोप' : 'Sample messages'}>
            {SAMPLES.map((s) => (
              <button key={s.word} type="button" className="lotus-key wheel-key" aria-pressed={message === s.word} onClick={() => setMessage(s.word)}>
                {s.means[lang]}
              </button>
            ))}
          </div>
          <label className="cipher-label" htmlFor="cipher-message">{mr ? 'किंवा स्वतःचा निरोप लिहा' : 'Or type your own message in Devanāgarī'}</label>
          <input id="cipher-message" className="cipher-input" lang="mr" maxLength={40} autoComplete="off" spellCheck={false} value={message} onChange={(e) => setMessage(e.target.value)} />
          <div className="cipher-out" aria-live="polite">
            <span>{mr ? 'गुप्त लिपीत' : 'In the secret writing'}</span>
            <strong lang="sa">{swapLetters(message) || '…'}</strong>
          </div>
          <button type="button" className="cipher-back" onClick={() => setMessage(swapLetters(message))}>
            {mr ? 'पुन्हा अदलाबदल करून पाहा' : 'Swap it once more'}
          </button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'या पद्धतीला ‘मूलदेवीय’ म्हणतात. यादीत नसलेली अक्षरे आणि काना-मात्रा तशाच राहतात. दोनदा अदलाबदल केली की मूळ निरोप परत मिळतो. इथे एक सोय आमची आहे: काना-मात्रा लागलेला ‘क’ आम्ही बदललेला नाही.'
          : 'This method is called Mūladevīya. Letters not in the list, and all vowel signs, stay as they are. Swap twice and the message returns. One simplification is ours: a क that carries a vowel sign is left unchanged.'}
      </figcaption>
    </figure>
  );
}
