'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['A', 'Waking', 'The mouth opens. So does the day: world, work, people. Attention goes outward.'],
    mr: ['अ', 'जागेपण', 'तोंड उघडते, तसा दिवस सुरू होतो. जग, काम, माणसे. लक्ष बाहेर.'] },
  { en: ['U', 'Dreaming', 'The lips grow round. The eyes are shut, and still there are streets, faces, fear. Attention goes inward.'],
    mr: ['उ', 'स्वप्न', 'ओठ गोल होतात. डोळे मिटलेले, तरी रस्ते दिसतात, चेहरे दिसतात, भीती वाटते. लक्ष आत.'] },
  { en: ['M', 'Deep sleep', 'The lips close. No wish, no dream. Everything flows together into one.'],
    mr: ['म्', 'गाढ झोप', 'ओठ मिटतात. इच्छा नाही, स्वप्नही नाही. सगळे एकात मिसळून गेलेले.'] },
  { en: ['…', 'And then?', 'No sound any more. The text calls this only “the fourth”. It isn’t another state beside the three, but that in which all three come and go.'],
    mr: ['…', 'आणि मग?', 'आता आवाजच नाही. ग्रंथ त्याला फक्त ‘चौथे’ म्हणतो. ही त्या तिन्हींसारखी आणखी एक अवस्था नाही. त्या तिन्ही अवस्था ज्यात येतात आणि जातात, ते हे ‘चौथे’.'] },
];

export default function MouthAndSilence() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg ommkar-svg" viewBox="0 0 260 200" aria-hidden="true">
          <rect className={['ommkar-day', 'ommkar-dusk', 'ommkar-night', 'fg-paper'][selected]} x="10" y="10" width="240" height="180" rx="8" />
          {selected === 0 && <g><path className="fg-red" d="M84 100C104 60 156 60 176 100C156 158 104 158 84 100Z" /><path className="fg-skin" d="M104 126C120 112 140 112 156 126C142 142 118 142 104 126Z" /></g>}
          {selected === 1 && <g><circle className="fg-skin" cx="130" cy="100" r="32" /><circle className="fg-red" cx="130" cy="100" r="17" /></g>}
          {selected === 2 && <path className="ommkar-lips" d="M86 100C104 84 122 92 130 96C138 92 156 84 174 100C156 116 104 116 86 100ZM86 100H174" />}
          {selected === 3 && <circle className="fg-line" cx="130" cy="100" r="3" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'सावकाश म्हणा: अ … उ … म् … आणि मग ऐका.' : 'Say it slowly: A … U … M … And then listen.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'ध्वनी निवडा' : 'Choose a sound'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel ommkar-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="ommkar-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मांडूक्य उपनिषदात अक्षराचे भाग आणि जाणिवेच्या अवस्था अशा जोडल्या आहेत.'
          : 'After the Māṇḍūkya Upaniṣad, which joins the parts of the syllable with the states of consciousness.'}
      </figcaption>
    </figure>
  );
}
