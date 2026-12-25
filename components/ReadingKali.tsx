'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const SIGNS: { id: string; name: Text; title: Text; text: Text }[] = [
  { id: 'dark', name: { en: 'The darkness', mr: 'काळा रंग' }, title: { en: 'All colours end in black', mr: 'सगळे रंग काळ्यात मिसळतात' }, text: { en: 'Kālī comes from kāla, time, and it also means the dark one. Time swallows everything, and she swallows time. As every colour disappears in black, says one Tantra, so all beings enter into her.', mr: 'काली या शब्दात ‘काल’ आहे, आणि काळा रंगही. काळ सगळ्यांना गिळतो, आणि ती काळालाही गिळते. जसे सगळे रंग काळ्यात नाहीसे होतात, तसे सगळे जीव तिच्यात सामावतात, असे एक तंत्र सांगते.' } },
  { id: 'tongue', name: { en: 'The tongue', mr: 'जीभ' }, title: { en: 'Hunger or embarrassment?', mr: 'भूक की लाज?' }, text: { en: 'In the older story she licks up the blood of a demon, from every drop of which a new one springs. In Bengal people tell it another way: she stepped on her husband by mistake, and bit her tongue!', mr: 'जुन्या कथेत रक्तबीज राक्षसाच्या प्रत्येक थेंबातून नवा राक्षस उठतो, म्हणून ती ते रक्त चाटून टाकते. बंगालमध्ये वेगळेच सांगतात: चुकून नवऱ्यावर पाय पडला, आणि तिने जीभ चावली!' } },
  { id: 'garland', name: { en: 'The garland', mr: 'माळ' }, title: { en: 'Fifty heads, fifty letters', mr: 'पन्नास मुंडकी, पन्नास अक्षरे' }, text: { en: 'It looks like a row of slain demons. The Tantric teachers read it as the Sanskrit alphabet, अ to क्ष. Every word, every mantra and so every thing is strung on her neck.', mr: 'पाहताना वाटते, मारलेल्या राक्षसांची मुंडकी. पण तांत्रिक आचार्य तिथे वर्णमाला वाचतात, अ पासून क्ष पर्यंत. प्रत्येक शब्द, प्रत्येक मंत्र, म्हणजे सगळे जगच तिच्या गळ्यात ओवलेले आहे.' } },
  { id: 'sword', name: { en: 'The sword', mr: 'तलवार' }, title: { en: 'What does she cut off?', mr: 'ती नेमके काय कापते?' }, text: { en: 'The left hands hold a sword and a severed head. The sword is knowledge and the head is “I”, say the commentators. It is the hardest thing to give up.', mr: 'डाव्या हातांत तलवार आणि कापलेले शिर. टीकाकार सांगतात: तलवार म्हणजे ज्ञान, आणि शिर म्हणजे ‘मी’पणा. तोच तर सोडायला सर्वांत कठीण.' } },
  { id: 'hands', name: { en: 'The right hands', mr: 'उजवे हात' }, title: { en: 'Do not be afraid', mr: 'भिऊ नकोस' }, text: { en: 'Look at the other side of the picture. One hand says “do not fear” and the other gives. The songs of Bengal call her simply Mā, mother.', mr: 'आता चित्राची दुसरी बाजू पाहा. एक हात म्हणतो ‘भिऊ नकोस’, आणि दुसरा वर देतो. म्हणून तर बंगालच्या गाण्यांत तिला नुसते ‘मा’ म्हणतात, आई.' } },
  { id: 'shiva', name: { en: 'Śiva below', mr: 'पायाखालचा शिव' }, title: { en: 'Take away the i', mr: 'इकार काढून टाका' }, text: { en: 'He lies still. She stands and moves. A well-known play on words says: take the vowel i, which is Śakti, out of śiva and only śava is left, a corpse. Without power even God cannot stir.', mr: 'तो निश्चल पडला आहे. ती उभी आहे, हलते आहे. एक प्रसिद्ध शब्दखेळ आहे: ‘शिव’मधला इकार म्हणजे शक्ती. तो काढून टाका, आणि उरते ‘शव’! शक्तीशिवाय देवालाही हलता येत नाही.' } },
];

const LETTERS = [['अ', 143, 126], ['इ', 147, 148], ['उ', 157, 167], ['क', 171, 179], ['च', 189, 179], ['त', 203, 167], ['म', 213, 148], ['क्ष', 217, 126]] as const;

export default function ReadingKali() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const sign = SIGNS[selected];
  const cls = (id: string) => `wheel-season kali-part kali-${id}${sign.id === id ? ' is-on' : ''}`;
  const pick = (id: string) => () => setSelected(SIGNS.findIndex((s) => s.id === id));

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg kali-svg" viewBox="0 0 360 320" aria-hidden="true">
          <g className={cls('shiva')} onClick={pick('shiva')}>
            <path d="M74 286 C74 272 96 272 98 284 L112 278 H238 C262 278 280 284 296 280 L300 292 C280 300 120 302 98 298 C90 304 74 300 74 286 Z" />
            <path className="kali-line" d="M80 282 H88 M80 286 H88 M80 290 H88" />
            {sign.id === 'shiva' && <text x={312} y={266} textAnchor="middle">शिव → शव</text>}
          </g>
          <g className={cls('dark')} onClick={pick('dark')}>
            <path className="kali-hair" d="M180 18 C132 18 128 66 122 110 C116 160 96 190 90 226 C126 214 140 200 146 180 H214 C220 200 234 214 270 226 C264 190 244 160 238 110 C232 66 228 18 180 18 Z" />
            <path d="M150 112 C160 106 200 106 210 112 C216 140 212 170 208 188 L226 262 H190 L186 278 H166 L170 262 H134 L152 188 C148 170 144 140 150 112 Z M168 92 H192 V112 H168 Z" />
            <ellipse cx={180} cy={68} rx={25} ry={30} />
          </g>
          <g className={cls('sword')} onClick={pick('sword')}>
            <path className="kali-arm" d="M208 118 L256 98 L268 66 M208 128 L258 144 L272 172" />
            <path d="M264 66 H282 L280 72 H266 Z M270 64 C266 40 272 22 292 10 C300 34 292 52 278 64 Z" />
            <path d="M272 176 C262 184 262 204 274 208 C288 206 290 184 280 176 Z" />
          </g>
          <g className={cls('hands')} onClick={pick('hands')}>
            <path className="kali-arm" d="M152 118 L104 98 L92 68 M152 128 L102 144 L88 172" />
            <path d="M84 70 V46 Q84 42 87 42 V36 Q90 32 93 36 V34 Q96 30 99 36 V44 L102 52 V68 Z M80 170 H98 V192 Q96 200 93 194 Q90 202 87 195 Q83 200 81 192 Z" />
          </g>
          <g className="kali-face"><path d="M165 66 Q171 60 177 66 Q171 71 165 66 Z M183 66 Q189 60 195 66 Q189 71 183 66 Z M180 46 Q185 52 180 58 Q175 52 180 46 Z" /></g>
          <path className="kali-crown" d="M156 48 L152 24 L166 34 L180 12 L194 34 L208 24 L204 48 C192 38 168 38 156 48 Z" />
          <g className={cls('tongue')} onClick={pick('tongue')}>
            <circle cx={180} cy={86} r={16} fill="transparent" stroke="none" />
            <path d="M170 80 H190 C190 84 187 85 185 85 V97 C185 103 175 103 175 97 V85 C173 85 170 84 170 80 Z" />
          </g>
          <g className={cls('garland')} onClick={pick('garland')}>
            {LETTERS.map(([l, x, y]) => <g key={l}><circle cx={x} cy={y} r={10.5} /><text x={x} y={y + 5} textAnchor="middle">{l}</text></g>)}
          </g>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'खूण निवडा' : 'Choose a sign'}>
            {SIGNS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel kali-panel" aria-live="polite">
            <h3>{sign.title[lang]}</h3>
            <p className="kali-text">{sign.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'दक्षिणाकालीचे सोपे रेखाचित्र. माळेतली आठच अक्षरे दाखवली आहेत. प्रत्येक खुणेचे याहून वेगळे अर्थही सांगितले जातात.'
          : 'A simple drawing of Dakṣiṇā Kālī, with only eight letters of the garland. Other meanings are also given for each sign.'}
      </figcaption>
    </figure>
  );
}
