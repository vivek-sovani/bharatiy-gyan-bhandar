'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['Fear', '“Where the mind is without fear and the head is held high”', 'The first wall is in the head. As a boy he ran away from school because he was afraid there.'],
    mr: ['भीती', 'जिथे मनात भय नाही, आणि मान ताठ आहे', 'पहिली भिंत डोक्यातच असते. लहानपणी त्यांना शाळेची भीती वाटे, म्हणून ते शाळा सोडून पळाले.'] },
  { en: ['Price', '“Where knowledge is free”', 'Free means two things: it costs nothing, and it is not on a lead.'],
    mr: ['किंमत', 'जिथे ज्ञान मुक्त आहे', 'मुक्त याचे दोन अर्थ: त्यासाठी पैसे पडत नाहीत, आणि त्याच्यावर कोणाचे बंधनही नाही.'] },
  { en: ['Fences', '“not been broken up into fragments by narrow domestic walls”', 'Caste, province, nation, too. He loved his country and distrusted nationalism.'],
    mr: ['कुंपणे', 'जिथे घराघरांच्या भिंतींनी जगाचे तुकडे केलेले नाहीत', 'जात, प्रांत, आणि राष्ट्रसुद्धा. त्यांचे देशावर प्रेम होते, पण राष्ट्रवादावर विश्वास नव्हता.'] },
  { en: ['Habit', '“the dreary desert sand of dead habit”', 'Reason is a clear stream, he writes. It must not run dry there.'],
    mr: ['सवय', 'जिथे विवेकाचा झरा रूढींच्या वाळवंटात आटत नाही', 'ते बुद्धीला स्वच्छ झरा म्हणतात. निर्जीव रूढींच्या वाळूत तो जिरून जाता कामा नये.'] },
  { en: ['Morning', '“Into that heaven of freedom, my Father, let my country awake.”', 'All the walls are gone. What is left is a tree, and somebody singing beneath it.'],
    mr: ['पहाट', 'त्या स्वातंत्र्याच्या स्वर्गात माझा देश जागा होवो', 'सगळ्या भिंती गेल्या. उरले एक झाड, आणि त्याखाली गाणारे कोणीतरी.'] },
];
const WALLS = ['M36 40H56V190H36Z', 'M224 40H244V190H224Z', 'M56 40H224V58H56Z', 'M56 150H224V190H56Z'];

export default function WithoutWalls() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg bhinti-svg" viewBox="0 0 280 210" aria-hidden="true">
          <circle className={selected === 4 ? 'bhinti-sun is-up' : 'bhinti-sun'} cx="206" cy="86" r="22" />
          <path className="bhinti-trunk" d="M134 190C138 160 134 140 126 116L134 120L140 104L146 122L156 112C146 140 146 164 150 190Z" />
          <path className="bhinti-leaves" d="M92 118C74 96 92 72 112 78C114 58 150 52 160 72C184 66 198 92 184 110C186 126 100 134 92 118Z" />
          <path className="bhinti-ground" d="M10 191H270" />
          {WALLS.map((d, i) => <path key={i} className={i < selected ? 'bhinti-wall is-gone' : i === selected ? 'bhinti-wall is-now' : 'bhinti-wall'} d={d} />)}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'या भिंतींच्या मागे एक झाड आहे. कवितेच्या प्रत्येक ओळीबरोबर एक भिंत पडते.' : 'There is a tree behind these walls. With each line of his poem one wall falls.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'भिंत निवडा' : 'Choose a wall'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel bhinti-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="bhinti-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'इंग्रजी ‘गीतांजली’तल्या ३५व्या कवितेवरून (१९१२). मराठी भाषांतर आमचे.'
          : 'From poem 35 of the English Gitanjali (1912).'}
      </figcaption>
    </figure>
  );
}
