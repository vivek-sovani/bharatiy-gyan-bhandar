'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const ink = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const SAINTS: { id: string; name: Text; work: Text; when: Text; verse: string; lang: string; sense: Text; icon: ReactNode }[] = [
  {
    id: 'andal', name: { en: 'Āṇṭāḷ', mr: 'आंडाळ' }, work: { en: 'Garlands', mr: 'हार गुंफणे' }, when: { en: 'Tamil country, c. 8th–9th c.', mr: 'तमिळ प्रदेश, सु. ८वे–९वे शतक' },
    verse: 'மார்கழித் திங்கள் மதி நிறைந்த நன்னாளால்', lang: 'ta',
    sense: { en: '“It is the month of Mārkaḻi, and the moon is full.” Her father wove garlands for the temple. She tried them on first, says the legend, and the god liked those best.', mr: '“मार्गळी महिना आहे, आणि चंद्र पूर्ण आहे.” त्यांचे वडील मंदिरासाठी हार गुंफत. त्या ते आधी स्वतः घालून पाहायच्या, आणि देवाला तेच जास्त आवडायचे, असे आख्यायिका सांगते.' },
    icon: <><path d="M-14 -12 C-12 14 12 14 14 -12" {...ink} />{[[-13, -4], [-9, 4], [0, 8], [9, 4], [13, -4]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3.4} fill="currentColor" />)}</>,
  },
  {
    id: 'basava', name: { en: 'Basavaṇṇa', mr: 'बसवण्णा' }, work: { en: 'Accounts', mr: 'खजिन्याचा हिशोब' }, when: { en: 'Kalyāṇa, 12th c.', mr: 'कल्याण, १२वे शतक' },
    verse: 'ಉಳ್ಳವರು ಶಿವಾಲಯ ಮಾಡುವರು', lang: 'kn',
    sense: { en: '“The rich will build temples for Śiva. What can I, a poor man, do? My legs are pillars, my body the shrine.” He was treasurer to a king, and he said that work itself is worship.', mr: '“श्रीमंत शिवालये बांधतील. मी गरीब काय करू? माझे पाय हेच खांब, देह हेच देऊळ.” ते राजाचे खजिनदार होते, आणि काम हीच पूजा असे सांगायचे.' },
    icon: <path d="M-12 -14 H12 V14 H-12 Z M-6 -7 H6 M-6 0 H6 M-6 7 H2" {...ink} />,
  },
  {
    id: 'namdev', name: { en: 'Nāmdev', mr: 'नामदेव' }, work: { en: 'Tailoring', mr: 'शिवणकाम' }, when: { en: 'Pandharpur and Punjab, 1270–1350', mr: 'पंढरपूर आणि पंजाब, १२७०–१३५०' },
    verse: 'मनु मेरो गजु जिहबा मेरी काती', lang: 'hi',
    sense: { en: '“My mind is the yardstick, my tongue the scissors.” With these, he says, he measures and cuts away the noose of death. The line is in the Guru Granth Sāhib.', mr: '“माझे मन हा गज, आणि जीभ ही कात्री.” यांनी मोजून मोजून मी मृत्यूचा फास कापतो, असे ते म्हणतात. ही ओळ गुरू ग्रंथ साहिबमध्ये आहे.' },
    icon: <><path d="M-12 -14 L6 8 M12 -14 L-6 8" {...ink} /><circle cx={-8} cy={11} r={4} {...ink} /><circle cx={8} cy={11} r={4} {...ink} /></>,
  },
  {
    id: 'janabai', name: { en: 'Janābāī', mr: 'जनाबाई' }, work: { en: 'Grinding', mr: 'दळण' }, when: { en: 'Maharashtra, 13th–14th c.', mr: 'महाराष्ट्र, १३वे–१४वे शतक' },
    verse: 'दळिता कांडिता । तुज गाईन अनंता ॥', lang: 'mr',
    sense: { en: '“Grinding and pounding, I will sing of you, O Endless One.” She was a maid in Nāmdev’s house. In her songs God comes and helps her with the housework.', mr: 'त्या नामदेवांच्या घरी कामाला होत्या. त्यांच्या अभंगांत देव स्वतः येतो आणि त्यांना घरकामात मदत करतो.' },
    icon: <><ellipse cx={0} cy={-2} rx={15} ry={6} {...ink} /><path d="M-15 -2 V7 C-15 15 15 15 15 7 V-2 M8 -4 V-14" {...ink} /></>,
  },
  {
    id: 'savata', name: { en: 'Sāvatā Māḷī', mr: 'सावता माळी' }, work: { en: 'Gardening', mr: 'मळा' }, when: { en: 'Araṇ near Solapur, 13th c.', mr: 'अरण, सोलापूरजवळ, १३वे शतक' },
    verse: 'कांदा मुळा भाजी । अवघी विठाई माझी ॥', lang: 'mr',
    sense: { en: '“Onion, radish, greens: all of it is my Viṭhāī.” He did not need to go to Pandharpur, for he met Viṭṭhal in his vegetable beds.', mr: 'त्यांना पंढरपूरला जायची गरज वाटली नाही. विठ्ठल त्यांना भाजीच्या वाफ्यातच भेटला.' },
    icon: <path d="M0 16 C-10 8 -8 -2 0 -2 C8 -2 10 8 0 16 Z M0 -2 V-8 M0 -4 C-10 -4 -10 -14 -6 -16 M0 -4 C10 -4 10 -14 6 -16" {...ink} />,
  },
  {
    id: 'sena', name: { en: 'Senā Nhāvī', mr: 'सेना न्हावी' }, work: { en: 'Barbering', mr: 'हजामत' }, when: { en: 'c. 14th c., date uncertain', mr: 'सु. १४वे शतक, काळ अनिश्चित' },
    verse: 'आम्ही वारिक वारिक । करूं हजामत बारीक ॥', lang: 'mr',
    sense: { en: '“We are barbers, and we shave very close.” Then he goes on: the mirror that we hold up is discernment, and the tweezers are detachment.', mr: 'आणि पुढे ते म्हणतात, आम्ही विवेकाचा आरसा दाखवतो आणि वैराग्याचा चिमटा हलवतो!' },
    icon: <><circle cx={0} cy={-5} r={10} {...ink} /><path d="M0 5 V16 M-5 -7 L1 -12 M-3 0 L6 -8" {...ink} /></>,
  },
  {
    id: 'kabir', name: { en: 'Kabīr', mr: 'कबीर' }, work: { en: 'Weaving', mr: 'विणकाम' }, when: { en: 'Banaras, 15th c.', mr: 'काशी, १५वे शतक' },
    verse: 'झीनी झीनी बीनी चदरिया', lang: 'hi',
    sense: { en: '“Fine, so fine, is this cloth that was woven.” The cloth is the body. Others wore it and soiled it, but Kabīr gives it back just as it was. The song is sung in his name.', mr: '“किती तलम विणली ही चादर!” चादर म्हणजे देह. इतरांनी ती पांघरून मळवली, कबीरांनी मात्र जशी होती तशी परत केली. हे गीत त्यांच्या नावाने गायले जाते.' },
    icon: <path d="M-14 -14 V14 M-7 -14 V14 M0 -14 V14 M7 -14 V14 M14 -14 V14 M-17 -8 H17 M-17 0 H17 M-17 8 H17" {...ink} />,
  },
  {
    id: 'ravidas', name: { en: 'Ravidās', mr: 'रोहिदास' }, work: { en: 'Leather', mr: 'चर्मकाम' }, when: { en: 'Banaras, 15th–16th c.', mr: 'काशी, १५वे–१६वे शतक' },
    verse: 'मन चंगा तो कठौती में गंगा', lang: 'hi',
    sense: { en: '“If the heart is good, the Gaṅgā is in this tub.” The tub is the one in which he soaked his leather. It is a proverb that people attribute to him.', mr: '“मन शुद्ध असेल, तर या कुंडातच गंगा आहे.” कुंड म्हणजे कातडे भिजवायचे त्यांचे भांडे. ही म्हण लोक त्यांच्या नावाने सांगतात.' },
    icon: <path d="M-16 8 C-16 0 -10 0 -8 -10 L2 -10 C2 0 16 0 16 8 Z M-16 8 V13 H16 V8 M-5 -4 H1" {...ink} />,
  },
];

const spot = (i: number): [number, number] => {
  const a = ((i * 45 - 90) * Math.PI) / 180;
  return [Math.round((180 + 138 * Math.cos(a)) * 10) / 10, Math.round((180 + 138 * Math.sin(a)) * 10) / 10];
};

export default function SaintsAtWork() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(4);
  const saint = SAINTS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg company-map" viewBox="0 0 360 360" aria-hidden="true">
          <circle cx={180} cy={180} r={138} className="saints-ring" />
          {SAINTS.map((s, i) => {
            const [x, y] = spot(i);
            return (
              <g key={s.id} className={`wheel-season company-group${i === selected ? ' is-on' : ''}`} onClick={() => setSelected(i)}>
                <circle cx={x} cy={y} r={32} className="company-disc" />
                <g transform={`translate(${x} ${y})`}>{s.icon}</g>
              </g>
            );
          })}
          <circle cx={180} cy={180} r={74} className="company-centre" />
          <g transform="translate(180 164) scale(2)" className="saints-tool">{saint.icon}</g>
          <text x={180} y={226} textAnchor="middle">{saint.name[lang]}</text>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'संत निवडा' : 'Choose a saint'}>
            {SAINTS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel saints-panel" aria-live="polite">
            <h3>{saint.work[lang]}</h3>
            <p className="saints-when">{saint.when[lang]}</p>
            <p className="saints-verse" lang={saint.lang}>{saint.verse}</p>
            <p className="saints-sense">{saint.sense[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'आठ संत, त्यांची रोजची कामे आणि त्यांच्या नावाने गायल्या जाणाऱ्या ओळी. यातल्या बऱ्याच ओळी पिढ्यान्‌पिढ्या तोंडी आल्या आहेत, म्हणून पाठ वेगवेगळे आढळतात.'
          : 'Eight saints, their daily work, and a line that is sung in the name of each. Many of these were handed down by word of mouth, so the wording varies.'}
      </figcaption>
    </figure>
  );
}
