'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

// The eighteen cantos of Bhāravi's Kirātārjunīya. `pause` marks a canto given mostly to description.
const CANTOS: { pause?: true; text: Text }[] = [
  { text: { en: 'A spy dressed as a student reports how well Duryodhana is ruling. Draupadī is stung, and tells Yudhiṣṭhira to act.', mr: 'विद्यार्थ्याच्या वेशातला हेर येऊन सांगतो, दुर्योधन राज्य उत्तम चालवतो आहे. द्रौपदीला ते लागते. आता तरी काही करा, असे ती युधिष्ठिराला सुनावते.' } },
  { text: { en: 'Bhīma wants war at once. Yudhiṣṭhira asks for patience. Then the sage Vyāsa walks in.', mr: 'भीमाला लगेच युद्ध हवे आहे. युधिष्ठिर म्हणतो, धीर धरा. इतक्यात व्यास येतात.' } },
  { text: { en: 'Vyāsa sends Arjuna to the Himalaya to win divine weapons by penance. Draupadī says goodbye.', mr: 'तप करून दिव्य अस्त्रे मिळव, असे सांगून व्यास अर्जुनाला हिमालयात पाठवतात. द्रौपदी त्याला निरोप देते.' } },
  { pause: true, text: { en: 'The road north. It is autumn: ripe rice, clear water, cows coming home.', mr: 'उत्तरेची वाट. शरद ऋतू आहे. पिकलेली भातशेती, नितळ पाणी, घरी परतणाऱ्या गाई.' } },
  { pause: true, text: { en: 'The Himalaya. A whole canto of snow, streams, minerals and light.', mr: 'हिमालय. बर्फ, झरे, खनिजे आणि प्रकाश, यांनीच भरलेला अख्खा सर्ग.' } },
  { text: { en: 'Arjuna begins his penance. Indra decides to test him and sends the nymphs of heaven.', mr: 'अर्जुन तप सुरू करतो. त्याची परीक्षा घ्यायला इंद्र अप्सरांना पाठवतो.' } },
  { pause: true, text: { en: 'The nymphs and their musicians travel across the sky with chariots and elephants, and make camp.', mr: 'अप्सरा आणि गंधर्व रथ-हत्तींसह आकाशातून प्रवास करतात आणि डोंगरावर तळ ठोकतात.' } },
  { pause: true, text: { en: 'They wander in the woods, pick flowers and bathe in the river.', mr: 'ते रानात फिरतात, फुले वेचतात, नदीत डुंबतात.' } },
  { pause: true, text: { en: 'Sunset, moonrise, wine and lovers’ quarrels. Arjuna is nowhere to be seen.', mr: 'सूर्यास्त, चंद्रोदय, मद्य आणि प्रेमातले रुसवेफुगवे. अर्जुनाचा पत्ताच नाही.' } },
  { text: { en: 'Morning. The nymphs try to charm Arjuna and fail. Some are charmed by him.', mr: 'सकाळ होते. अप्सरा अर्जुनाला मोहात पाडायला जातात आणि हरतात. उलट काही जणीच त्याच्यावर भाळतात.' } },
  { text: { en: 'Indra comes as an old sage and argues with him. Pleased with the answers, he tells Arjuna to worship Śiva.', mr: 'इंद्र म्हाताऱ्या ऋषीच्या वेशात येऊन त्याच्याशी वाद घालतो. उत्तरे ऐकून खूश होतो आणि म्हणतो, आता शिवाची आराधना कर.' } },
  { text: { en: 'The penance grows fierce. A demon comes as a wild boar to kill him, and Śiva sets out as a mountain hunter, a kirāta.', mr: 'तप आणखी कडक होते. त्याला मारायला एक दैत्य रानडुकराच्या रूपात येतो. शिवही निघतात, किराताच्या म्हणजे डोंगरी शिकाऱ्याच्या वेशात.' } },
  { text: { en: 'Two arrows strike one boar. Whose kill is it? The hunter’s messenger comes to claim the arrow.', mr: 'डुक्कर एक, बाण दोन. शिकार कोणाची? किराताचा दूत बाण मागायला येतो.' } },
  { text: { en: 'Arjuna refuses to give way. The hunter’s army attacks him.', mr: 'अर्जुन माघार घेत नाही. किराताची सेना त्याच्यावर चालून येते.' } },
  { text: { en: 'The battle, told in word-puzzles. One verse uses almost a single consonant; others read the same in several directions.', mr: 'युद्धाचे वर्णन, तेही शब्दांच्या कोड्यांत. एका श्लोकात जवळजवळ एकच व्यंजन, तर काही श्लोक वेगवेगळ्या दिशांनी वाचले तरी सारखेच.' } },
  { text: { en: 'Arjuna uses his magic weapons. The hunter undoes every one of them.', mr: 'अर्जुन दिव्य अस्त्रे सोडतो. किरात एकेक अस्त्र निष्फळ करतो.' } },
  { text: { en: 'He loses his arrows, then his sword, and goes on fighting with rocks and trees.', mr: 'बाण संपतात, तलवारही जाते. तरी तो दगड आणि झाडे घेऊन लढतच राहतो.' } },
  { text: { en: 'They wrestle. The hunter shows himself as Śiva, embraces him and gives him the great weapon.', mr: 'शेवटी कुस्ती होते. किरात आपले खरे रूप दाखवतो: तो साक्षात शिव! तो अर्जुनाला मिठीत घेतो आणि महान अस्त्र देतो.' } },
];

const POINTS = CANTOS.reduce<{ x: number; y: number }[]>((all, c, i) => {
  const last = all[i - 1]?.y ?? 214;
  return [...all, { x: 26 + i * 19.2, y: i && !c.pause ? last - 14.5 : last }];
}, []);

export default function CantoClimb() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const canto = CANTOS[selected];
  const here = POINTS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg" viewBox="0 0 380 246" aria-hidden="true">
          <path d="M8 236 L112 150 L150 172 L236 96 L268 118 L356 18 L374 40 V236 Z" className="climb-hill" />
          <polyline points={POINTS.map((p) => `${p.x},${p.y}`).join(' ')} className="climb-path" />
          {POINTS.map((p, i) => (
            <g key={p.x} className="wheel-season" onClick={() => setSelected(i)}>
              <rect x={p.x - 9.6} y={p.y - 24} width={19.2} height={48} fill="transparent" />
              {CANTOS[i].pause
                ? <circle cx={p.x} cy={p.y} r={7} className="climb-pause" />
                : <rect x={p.x - 6} y={p.y - 6} width={12} height={12} className="climb-story" />}
            </g>
          ))}
          <circle cx={here.x} cy={here.y} r={13} className="climb-here" />
        </svg>
        <div className="lotus-side">
          <div className="canto-keys" role="group" aria-label={mr ? 'सर्ग निवडा' : 'Choose a canto'}>
            {CANTOS.map((c, i) => (
              <button key={i} type="button" className={c.pause ? 'canto-key is-pause' : 'canto-key'} aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {(i + 1).toLocaleString(mr ? 'mr-IN' : 'en')}
              </button>
            ))}
          </div>
          <div className="wheel-panel climb-panel" aria-live="polite">
            <h3>
              {mr ? `सर्ग ${(selected + 1).toLocaleString('mr-IN')}` : `Canto ${selected + 1}`}{' '}
              <span>{canto.pause ? (mr ? 'गोष्ट थांबते' : 'The story pauses') : (mr ? 'गोष्ट पुढे सरकते' : 'The story moves')}</span>
            </h3>
            <p>{canto.text[lang]}</p>
          </div>
          <div className="wheel-legend">
            <span><i className="climb-dot-story" />{mr ? 'गोष्ट' : 'Story'}</span>
            <span><i className="climb-dot-pause" />{mr ? 'वर्णन' : 'Description'}</span>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'भारवीचे ‘किरातार्जुनीय’, सर्गानुसार. कोणता सर्ग गोष्टीचा आणि कोणता वर्णनाचा, ही विभागणी आमची आहे. बऱ्याच सर्गांत दोन्ही थोडे थोडे असते.'
          : 'Bhāravi’s Kirātārjunīya, canto by canto. Sorting them into story and description is our own reading; many cantos have some of both.'}
      </figcaption>
    </figure>
  );
}
