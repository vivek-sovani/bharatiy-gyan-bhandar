'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Who sends my mind?', 'Kena', 'You didn’t decide to have your last thought. Where did it come from, then?'],
    mr: ['माझे मन कोण चालवते?', 'केन', 'मनात आलेला शेवटचा विचार तुम्ही ठरवून आणला नव्हता. मग तो आला कुठून?'] },
  { en: ['Is there one key to everything?', 'Muṇḍaka', '“What must I know so that I know everything?” asks Śaunaka, a man with a big household.'],
    mr: ['सगळ्याची एकच किल्ली आहे का?', 'मुंडक', '‘काय कळले, की सगळे कळते?’ मोठ्या घराचे धनी शौनक विचारतात.'] },
  { en: ['Who is awake while I sleep?', 'Praśna, Māṇḍūkya', 'In deep sleep there is no world and no I. And in the morning you say, “I slept well.” Who noticed?'],
    mr: ['मी झोपतो तेव्हा जागे कोण असते?', 'प्रश्न, मांडूक्य', 'गाढ झोपेत जग नसते, मीही नसतो. तरी सकाळी म्हणतो, ‘छान झोप लागली’. हे कोणाला कळले?'] },
  { en: ['What is left when someone dies?', 'Kaṭha', 'A boy asks Death himself. Death would rather give him elephants than an answer.'],
    mr: ['माणूस गेल्यावर काय उरते?', 'कठ', 'एक मुलगा थेट यमालाच विचारतो. यम म्हणतो, हत्ती घे, घोडे घे, पण हे विचारू नकोस!'] },
  { en: ['Will wealth make me immortal?', 'Bṛhadāraṇyaka', 'Maitreyī asks this when her husband wants to divide his property. His answer: no. Then what shall I do with it? she says.'],
    mr: ['संपत्तीने अमर होता येईल का?', 'बृहदारण्यक', 'याज्ञवल्क्य संपत्ती वाटायला निघतात, तेव्हा मैत्रेयी हे विचारतात. उत्तर येते, ‘नाही.’ तेव्हा त्या म्हणतात, ‘मग मी ती घेऊन काय करू?’'] },
  { en: ['Who am I?', 'Chāndogya', '“You are that, Śvetaketu,” says a father to his son. Nine times, each time with a new example.'],
    mr: ['मी कोण?', 'छांदोग्य', '‘ते तूच आहेस, श्वेतकेतू,’ वडील मुलाला सांगतात. नऊ वेळा, आणि प्रत्येक वेळी नवे उदाहरण देऊन.'] },
];

export default function SitCloser() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg javal-svg" viewBox="0 0 300 200" aria-hidden="true">
          <path className="fg-leaf" d="M222 84C176 84 178 34 214 34C222 6 268 10 266 38C300 44 292 88 256 84Z" />
          <path className="fg-wood" d="M232 84H248V180H232Z" />
          <path className="fg-line" d="M10 180H290" />
          <g className="fg-red" transform="translate(214 180) scale(1)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g>
          <g className="javal-pupil" style={{ transform: `translateX(${selected * 26}px)` }}><g className="fg-ink" transform="translate(34 180) scale(0.86)"><circle cy="-36" r="8" /><path d="M-13 -8C-13 -24 -8 -26 0 -26S13 -24 13 -8ZM-22 0C-24 -14 24 -14 22 0Z" /></g></g>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'उप-नि-षद: जवळ बसणे. प्रत्येक प्रश्नाबरोबर थोडे जवळ सरका.' : 'Upa-ni-ṣad: “sitting down near”. With each question, move a little closer.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रश्न निवडा' : 'Choose a question'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel javal-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="javal-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'प्रश्न थोडक्यात, आमच्या शब्दांत दिले आहेत. कोणत्या उपनिषदातले, ते सोबत लिहिले आहे.'
          : 'The questions are shortened and put in our own words. The Upaniṣad each comes from is named beside it.'}
      </figcaption>
    </figure>
  );
}
