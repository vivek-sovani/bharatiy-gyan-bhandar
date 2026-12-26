'use client';

import { useRef, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { at: 4, wide: 4, en: ['Sa', 'The peacock', 'Ṣaḍja, “born of six”: from it the other six are reckoned. It gets a broad space of four steps.'],
    mr: ['सा', 'मोर', 'षड्ज. बाकीचे सहा याच्या आधाराने ठरतात. त्याला चार श्रुतींची प्रशस्त जागा.'] },
  { at: 7, wide: 3, en: ['Ri', 'The cātaka bird', 'Ṛṣabha. In other books it is the bull, since that is what the name means. Three steps.'],
    mr: ['रे', 'चातक', 'ऋषभ. इतर ग्रंथांत इथे बैल आहे, कारण ऋषभ म्हणजे बैलच! तीन श्रुती.'] },
  { at: 9, wide: 2, en: ['Ga', 'The goat', 'Gāndhāra. Only two steps wide, so it sits close to its neighbour.'],
    mr: ['ग', 'बकरा', 'गांधार. फक्त दोन श्रुती, म्हणून तो शेजाऱ्याला अगदी खेटून.'] },
  { at: 13, wide: 4, en: ['Ma', 'The heron', 'Madhyama, “the middle one”. And so it is: three notes before it and three after.'],
    mr: ['म', 'क्रौंच', 'मध्यम, म्हणजे मधला. खरेच मधला: तीन स्वर आधी, तीन नंतर.'] },
  { at: 17, wide: 4, en: ['Pa', 'The koel', 'Pañcama, “the fifth”. Poets loved to say that in spring the koel sings Pa.'],
    mr: ['प', 'कोकीळ', 'पंचम, म्हणजे पाचवा. वसंतात कोकीळ पंचमात गाते, हे कवींचे लाडके वाक्य.'] },
  { at: 20, wide: 3, en: ['Dha', 'The frog', 'Dhaivata. Others hear a horse here. The books don’t always agree about the choir!'],
    mr: ['ध', 'बेडूक', 'धैवत. काहींना इथे घोडा ऐकू येतो. या वृंदावर सगळ्या ग्रंथांचे एकमत नाही!'] },
  { at: 22, wide: 2, en: ['Ni', 'The elephant', 'Niṣāda, the last. Two steps, and then Sa begins again, one octave higher.'],
    mr: ['नी', 'हत्ती', 'निषाद, शेवटचा. दोन श्रुती, आणि मग पुन्हा सा, एक सप्तक वर.'] },
];

export default function TwentyTwoSteps() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const audio = useRef<AudioContext | null>(null);
  const play = (at: number) => {
    try {
      const ctx = audio.current ?? (audio.current = new AudioContext());
      void ctx.resume();
      const now = ctx.currentTime;
      [1, 2, 3].forEach((h) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 240 * 2 ** ((at - 4) / 22) * h;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.16 / h ** 2, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.7);
      });
    } catch {}
  };
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg shruti-svg" viewBox="0 0 280 190" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => {
            const n = i + 1;
            const owner = ITEMS.findIndex((it) => n <= it.at);
            const a = Math.PI * (1 - i / 21);
            const x = 140 + 116 * Math.cos(a);
            const y = 160 - 116 * Math.sin(a);
            const main = ITEMS[owner].at === n;
            return (
              <g key={i} className={`shruti-step${owner === selected ? ' is-now' : ''}${main ? ' is-note' : ''}`}>
                <path d={`M${140 + 92 * Math.cos(a)} ${160 - 92 * Math.sin(a)}L${x} ${y}`} />
                {main && <circle cx={x} cy={y} r="6" />}
                {main && <text x={140 + 134 * Math.cos(a)} y={165 - 134 * Math.sin(a)}>{(mr ? ITEMS[owner].mr : ITEMS[owner].en)[0]}</text>}
              </g>
            );
          })}
          <text className="shruti-big" x="140" y="146">{(mr ? item.mr : item.en)[0]}</text>
          <text className="shruti-small" x="140" y="172">{mr ? `${'०१२३४'[item.wide]} श्रुती` : `${item.wide} steps`}</text>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'एक सप्तक, बावीस सूक्ष्म पायऱ्या, सात स्वर. स्वर निवडा आणि ऐका.' : 'One octave, twenty-two tiny steps, seven notes. Choose a note and listen.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'स्वर निवडा' : 'Choose a note'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => { setSelected(i); play(it.at); }}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel shruti-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="shruti-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'श्रुती भरतांच्या जुन्या षड्जग्रामाप्रमाणे, प्राणी संगीतरत्नाकराप्रमाणे. आवाज बावीस समान पायऱ्यांनी काढला आहे, म्हणजे तो फक्त जवळपासचा.'
          : 'Steps after Bharata’s old scale, animals after the Saṅgīta-ratnākara. The sound uses twenty-two equal steps, which is only an approximation.'}
      </figcaption>
    </figure>
  );
}
