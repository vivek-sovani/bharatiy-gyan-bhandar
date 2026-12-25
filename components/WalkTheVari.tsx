'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const HALTS: { at: [number, number]; side: 1 | -1; name: Text; text: Text }[] = [
  { at: [70, 34], side: 1, name: { en: 'Āḷandī', mr: 'आळंदी' }, text: { en: 'Jñāneśvar’s sandals are placed in a silver palanquin. It is June and the first rain has fallen. The walk will take about three weeks and cover some 225 to 250 kilometres.', mr: 'ज्ञानेश्वरांच्या पादुका चांदीच्या पालखीत ठेवल्या जातात. जून महिना, नुकताच पाऊस झालेला. पुढचे तीन आठवडे, सव्वादोनशे ते अडीचशे किलोमीटर, चालत.' } },
  { at: [128, 62], side: 1, name: { en: 'Puṇe', mr: 'पुणे' }, text: { en: 'Tukārām’s palanquin comes from Dehū, and the city stops its traffic for both. Office workers bend to touch the feet of farmers. People hand out tea, raincoats and even free haircuts.', mr: 'देहूहून तुकोबांची पालखी येते, आणि दोन्ही पालख्यांसाठी सगळे शहर थांबते. ऑफिसला निघालेली माणसे शेतकऱ्यांच्या पाया पडतात. कोणी चहा वाटते, कोणी रेनकोट, कोणी फुकट दाढी-कटिंगही करून देते.' } },
  { at: [212, 74], side: 1, name: { en: 'Sāsvaḍ', mr: 'सासवड' }, text: { en: 'First the long climb of Dive Ghāṭ. From above, the road looks like a white river flowing uphill. At Sāsvaḍ rests Sopān, the younger brother of Jñāneśvar.', mr: 'आधी दिवे घाटाची मोठी चढण. वरून पाहिले, तर पांढरी नदीच डोंगर चढते आहे असे वाटते. सासवडला ज्ञानेश्वरांचे धाकटे भाऊ सोपानदेव यांची समाधी आहे.' } },
  { at: [286, 104], side: -1, name: { en: 'Jejurī', mr: 'जेजुरी' }, text: { en: 'Khaṇḍobā’s hill. The Vārkarīs of Viṭṭhal are welcomed here with handfuls of turmeric, and the air turns gold.', mr: 'खंडोबाचा गड. विठ्ठलाच्या वारकऱ्यांचे इथे भंडारा उधळून स्वागत होते, आणि सगळी हवा सोनेरी होते.' } },
  { at: [236, 142], side: 1, name: { en: 'The Nīrā river', mr: 'नीरा नदी' }, text: { en: 'The sandals are bathed in the river, and the walkers bathe too. On the other bank Sātārā district begins.', mr: 'पादुकांना नदीत स्नान घातले जाते, आणि वारकरीही अंघोळ उरकतात. पलीकडे सातारा जिल्हा लागतो.' } },
  { at: [146, 164], side: -1, name: { en: 'Cāndobācā Limb', mr: 'चांदोबाचा लिंब' }, text: { en: 'The first ringaṇ. Everybody stands in two lines, and a riderless horse gallops between them. Tradition says that Jñāneśvar is riding it. People pick up the dust that its hooves have touched.', mr: 'पहिले रिंगण. सगळे दोन रांगांत उभे राहतात, आणि मधून स्वार नसलेला घोडा दौडत जातो. त्यावर माउली स्वार असतात, अशी श्रद्धा. त्याच्या टापांखालची धूळ लोक कपाळी लावतात.' } },
  { at: [76, 202], side: 1, name: { en: 'Māḷśiras', mr: 'माळशिरस' }, text: { en: 'By now blisters have healed and strangers have become friends. In the evening each group sings, eats together and sleeps in tents or in somebody’s courtyard.', mr: 'आतापर्यंत पायाचे फोड बरे झालेले असतात, आणि अनोळखी माणसे मित्र झालेली असतात. संध्याकाळी प्रत्येक दिंडीत भजन, एकत्र जेवण, आणि झोप तंबूत किंवा कोणाच्या तरी अंगणात.' } },
  { at: [160, 238], side: 1, name: { en: 'Vākharī', mr: 'वाखरी' }, text: { en: 'The palanquins of many saints meet here, a few miles from the goal. Nivṛtti, Muktābāī, Eknāth, Tukārām: brothers, sister and later singers are together once more.', mr: 'पंढरपूर आता हाकेच्या अंतरावर. इथे अनेक संतांच्या पालख्या एकमेकींना भेटतात. निवृत्तीनाथ, मुक्ताबाई, एकनाथ, तुकोबा, सगळे पुन्हा एकदा एकत्र.' } },
  { at: [268, 262], side: -1, name: { en: 'Paṇḍharpūr', mr: 'पंढरपूर' }, text: { en: 'Āṣāḍhī Ekādaśī. The queue to see Viṭṭhal can last more than a day. Many simply look at the pinnacle of the temple, bow, and turn for home. The walking was the prayer.', mr: 'आषाढी एकादशी. विठ्ठलाच्या दर्शनाच्या रांगेत एक दिवसाहूनही जास्त वेळ उभे राहावे लागते. अनेक जण नुसते कळसाचे दर्शन घेतात, हात जोडतात आणि घरी निघतात. कारण चालणे हीच त्यांची पूजा.' } },
];

const ROAD = HALTS.map(({ at: [x, y] }, i) => {
  if (!i) return `M${x} ${y}`;
  const [px, py] = HALTS[i - 1].at;
  const bend = i === 4 ? 40 : i === 7 ? -36 : 0;
  return bend ? `C${px + bend} ${py + 14} ${x + bend} ${y - 4} ${x} ${y}` : `C${(px + x) / 2} ${py} ${(px + x) / 2} ${y} ${x} ${y}`;
});

export default function WalkTheVari() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const halt = HALTS[selected];
  const [fx, fy] = halt.at;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vari-svg" viewBox="0 0 360 300" aria-hidden="true">
          <path className="vari-road" d={ROAD.join(' ')} />
          <path className="vari-walked" d={ROAD.slice(0, selected + 1).join(' ')} />
          <path className="vari-temple" d="M290 268 V238 H326 V268 Z M294 238 L302 212 H314 L322 238 Z M308 212 V198 L322 203 L308 208 M302 268 V252 H314 V268" />
          {HALTS.map(({ at: [x, y], side, name }, i) => (
            <g key={name.en} className={`wheel-season${i === selected ? ' is-on' : ''}`} onClick={() => setSelected(i)}>
              <circle cx={x} cy={y} r={18} fill="transparent" />
              <circle className="vari-dot" cx={x} cy={y} r={i === selected ? 7 : 5} />
              <text x={x} y={side === 1 ? y + 22 : y - 14} textAnchor="middle">{name[lang]}</text>
            </g>
          ))}
          <g className="vari-flag" transform={`translate(${fx} ${fy})`}>
            <path d="M0 -4 V-32" /><path className="vari-cloth" d="M0 -32 L22 -27 L12 -23 L22 -17 L0 -14 Z" />
          </g>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'मुक्काम निवडा' : 'Choose a halt'}>
            {HALTS.map((h, i) => (
              <button key={h.name.en} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{h.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel vari-panel" aria-live="polite">
            <h3>{halt.name[lang]}</h3>
            <p className="vari-text">{halt.text[lang]}</p>
          </div>
          {selected < HALTS.length - 1 && <button type="button" className="cipher-back" onClick={() => setSelected(selected + 1)}>{mr ? 'पुढे चला, माउली' : 'Walk on, Māulī'}</button>}
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ज्ञानेश्वरांच्या पालखीच्या वाटेवरची काही ठिकाणे. नकाशा प्रमाणात काढलेला नाही, आणि सगळे मुक्काम दाखवलेले नाहीत.'
          : 'Some places on the road of Jñāneśvar’s palanquin. The map is not to scale and does not show every halt.'}
      </figcaption>
    </figure>
  );
}
