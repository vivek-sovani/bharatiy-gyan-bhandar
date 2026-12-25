'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const EDGE = 'C222 40 218 70 222 92 L200 122 C198 130 208 132 214 134 C204 140 204 146 212 150 C206 154 206 162 214 166 C206 176 208 194 224 198 C240 204 236 230 256 244';
const EDGE_BACK = 'C124 230 120 204 136 198 C152 194 154 176 146 166 C154 162 154 154 148 150 C156 146 156 140 146 134 C152 132 162 130 160 122 L138 92 C142 70 138 40 110 20';

const STEPS: { id: string; pot: boolean; faces: boolean; name: Text; title: Text; text: Text }[] = [
  { id: 'look', pot: true, faces: false, name: { en: 'Look', mr: 'पाहा' }, title: { en: 'A pot, of course', mr: 'कलश आहे, आणखी काय!' }, text: { en: 'You are quite sure. There is one thing in the picture, and it stands in the middle.', mr: 'अगदी खात्री आहे. चित्रात एकच गोष्ट आहे, आणि ती मधोमध उभी आहे.' } },
  { id: 'told', pot: false, faces: false, name: { en: 'A hint', mr: 'एक खूण' }, title: { en: '“Look at the sides”', mr: '“बाजूला पाहा की”' }, text: { en: 'Somebody who has already seen it tells you: look at the edges, there are noses there. That is the work of a guru. They add nothing. They only point.', mr: 'ज्याला आधीच दिसले आहे असा कोणीतरी म्हणतो: कडा पाहा, तिथे नाक आहे. गुरूचे काम एवढेच. ते काही भर घालत नाहीत, नुसते बोट दाखवतात.' } },
  { id: 'seen', pot: false, faces: true, name: { en: 'Oh!', mr: 'अरेच्चा!' }, title: { en: 'Two faces', mr: 'दोन चेहरे' }, text: { en: 'There they are! They were there all the time, and not one line has moved. Nor can you stop seeing them now. This is pratyabhijñā, recognition.', mr: 'हे काय, इथेच तर आहेत! सगळा वेळ इथेच होते. एक रेघही हललेली नाही. आणि आता ते दिसल्यावाचून राहतच नाहीत. हीच प्रत्यभिज्ञा, म्हणजे ओळख पटणे.' } },
  { id: 'love', pot: true, faces: true, name: { en: 'Utpaladeva’s story', mr: 'उत्पलदेवांची गोष्ट' }, title: { en: 'The stranger at the door', mr: 'दारातला अनोळखी' }, text: { en: 'A woman longs for a man whom she knows only from what people say. One day he stands before her, and she feels nothing, for to her he is just anyone. Then someone says: “It is he!” So it is with us and the Lord within, writes Utpaladeva.', mr: 'एक स्त्री एका पुरुषावर जीव लावून बसली आहे, पण तो तिला फक्त ऐकून माहीत आहे. एक दिवस तो समोर उभा राहतो, आणि तिला काहीच वाटत नाही, कारण तिच्या लेखी तो कोणीतरी एक. मग कोणी सांगते: “अगं, हाच तो!” आपले आणि आतल्या ईश्वराचेही असेच आहे, असे उत्पलदेव लिहितात.' } },
];

export default function SeeItAgain() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = STEPS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg olakh-svg" viewBox="0 0 360 264" aria-hidden="true">
          <path className={`olakh-pot${now.pot ? ' is-on' : ''}`} d={`M250 20 ${EDGE} H104 ${EDGE_BACK} Z`} />
          <path className={`olakh-face${now.faces ? ' is-on' : ''}`} d={`M250 20 ${EDGE} H350 V20 Z`} />
          <path className={`olakh-face${now.faces ? ' is-on' : ''}`} d={`M104 244 ${EDGE_BACK} H10 V244 Z`} />
          <path className="olakh-edge" d={`M250 20 ${EDGE} M104 244 ${EDGE_BACK}`} />
          {now.id === 'told' && <><path className="olakh-hint" d="M250 122 H212 M220 115 L212 122 L220 129" /><path className="olakh-hint" d="M110 122 H148 M140 115 L148 122 L140 129" /></>}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'पायरी निवडा' : 'Choose a step'}>
            {STEPS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel olakh-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="olakh-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'कलश आणि चेहऱ्यांचे चित्र आधुनिक मानसशास्त्रातले, आम्ही उदाहरणासाठी घेतलेले. गोष्ट उत्पलदेवांच्या कारिकांच्या शेवटची.'
          : 'The picture of a vase and two faces comes from modern psychology, and is our own comparison. The story stands at the end of Utpaladeva’s verses.'}
      </figcaption>
    </figure>
  );
}
