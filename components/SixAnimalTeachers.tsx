'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ANIMAL = [
  'M70 180V130C66 108 80 96 110 96L170 92L190 110L184 180H170L166 138H100L88 144V180ZM72 122C48 116 40 96 48 78L56 80C52 94 60 106 78 110ZM40 78a10 10 0 1 0 20 0a10 10 0 1 0 -20 0',
  'M128 180L132 138C104 136 84 122 74 104C104 104 128 100 146 88C160 76 150 60 158 44C162 32 178 30 184 38L222 46L184 48C170 54 176 74 168 94C162 116 150 130 140 138L138 180Z',
  'M136 180V150C104 146 92 126 92 100C78 106 66 90 72 60C82 72 92 70 100 88C120 98 150 100 166 78C164 60 170 46 176 46L178 34L184 44L190 34L192 46C202 54 200 80 192 92C188 128 176 146 152 150V180Z',
  'M136 180L132 146C108 150 84 154 50 168C70 140 88 112 122 98C146 88 166 92 178 82C188 70 208 74 212 86L238 94L212 98C206 124 180 146 146 146L148 180Z',
  'M76 180V124C60 118 52 98 60 84C64 100 76 106 92 106H160L178 74L172 56L190 62C204 60 212 70 214 80L230 86C230 96 214 98 202 98L186 128V180H174L170 136H98L88 180Z',
  'M70 180V122C70 106 84 100 104 100H158L190 70L184 36L196 56L204 32L210 58C222 64 238 88 240 98C236 108 222 106 212 94L200 96L182 130V180H168L164 138H98L84 146V180ZM72 112C60 122 60 138 62 150L56 150C52 132 56 114 70 106Z',
];

const ITEMS = [
  { en: ['Lion', 'teaches one thing', 'Whether the task is big or small, put your whole strength into it.'],
    mr: ['सिंह', 'एक गोष्ट शिकवतो', 'काम मोठे असो की छोटे, पूर्ण ताकदीने करा.'] },
  { en: ['Crane', 'teaches one thing', 'Stand still. Look at the place, the time and your own strength. Then act.'],
    mr: ['बगळा', 'एक गोष्ट शिकवतो', 'स्थिर उभे राहा. जागा, वेळ आणि आपले बळ ओळखा. मगच पुढे व्हा.'] },
  { en: ['Rooster', 'teaches four things', 'Get up early. Stand up for yourself. Share with your own. Find your food by scratching for it.'],
    mr: ['कोंबडा', 'चार गोष्टी शिकवतो', 'लवकर उठा. लढायची वेळ आली, तर मागे हटू नका. आपल्यांना वाटा द्या. पोटासाठी कष्ट करा.'] },
  { en: ['Crow', 'teaches five things', 'Put something by, keep your eyes open, don’t trust too quickly, be bold, and keep private things private.'],
    mr: ['कावळा', 'पाच गोष्टी शिकवतो', 'थोडे साठवून ठेवा, सावध राहा, पटकन विश्वास ठेवू नका, धीट व्हा, आणि खासगी ते खासगीच ठेवा.'] },
  { en: ['Dog', 'teaches six things', 'Eats a lot when there is a lot, content with little. Sleeps deeply, wakes at once. Faithful and brave.'],
    mr: ['कुत्रा', 'सहा गोष्टी शिकवतो', 'असेल तेव्हा भरपूर खातो, नसेल तर थोड्यावरही खूश. गाढ झोपतो, पण लगेच जागा होतो. इमानी आणि शूर.'] },
  { en: ['Donkey', 'teaches three things', 'Goes on carrying though it is tired. Minds neither heat nor cold. And always goes about contentedly.'],
    mr: ['गाढव', 'तीन गोष्टी शिकवते', 'थकले तरी ओझे वाहते. ऊन-थंडीची तक्रार करत नाही. आणि नेहमी समाधानी असते.'] },
];

export default function SixAnimalTeachers() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg prani-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-line" d="M20 180H260" />
          <path className={['fg-gold', 'prani-white', 'fg-red', 'fg-ink', 'fg-wood', 'fg-ink'][selected]} d={ANIMAL[selected]} />
          {selected === 0 && <circle className="fg-wood" cx="186" cy="82" r="38" opacity=".55" />}
          {selected === 0 && <circle className="fg-gold" cx="190" cy="84" r="23" />}
          {selected === 2 && <path className="fg-gold" d="M196 62L214 68L196 74Z" />}
          <circle className="prani-eye" cx={[196, 176, 186, 198, 200, 214][selected]} cy={[78, 40, 62, 88, 74, 70][selected]} r="3" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'वीस धडे, आणि एकही माणूस शिकवायला नाही!' : 'Twenty lessons, and not one human teacher.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'शिक्षक निवडा' : 'Choose a teacher'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel prani-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="prani-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'चाणक्यनीती, अध्याय ६ वरून. आवृत्तीनुसार श्लोकांचे क्रमांक आणि शब्द बदलतात.'
          : 'After Cāṇakya-nīti, chapter 6. Verse numbers and wording differ between editions.'}
      </figcaption>
    </figure>
  );
}
