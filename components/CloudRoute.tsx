'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

// Stops from the Pūrvamegha, placed by longitude and latitude. Alakā is not a real place.
const STOPS: { id: string; at: [number, number]; name: Text; now: Text; text: Text; dx?: number; dy?: number; anchor?: 'start' | 'end' | 'middle' }[] = [
  { id: 'ramagiri', at: [79.3, 21.4], name: { en: 'Rāmagiri', mr: 'रामगिरी' }, now: { en: 'usually taken as Ramtek, near Nagpur', mr: 'सहसा नागपूरजवळचे रामटेक मानतात' }, dy: 26, anchor: 'middle',
    text: { en: 'The first rains. A yakṣa, sent away from his wife for a year, sees a cloud leaning on the hill like an elephant butting a bank. He offers it flowers and asks it to carry a message.', mr: 'आषाढाचे दिवस. वर्षभरासाठी पत्नीपासून दूर पाठवलेल्या यक्षाला डोंगराला टेकलेला ढग दिसतो, जणू मातीच्या बांधाला धडका देणारा हत्ती. तो ढगाला फुले वाहतो आणि म्हणतो, माझा निरोप नेशील का?' } },
  { id: 'narmada', at: [78.4, 22.8], name: { en: 'Revā', mr: 'रेवा' }, now: { en: 'the river Narmadā', mr: 'नर्मदा नदी' }, dx: 16, dy: -6,
    text: { en: 'The river breaks over the rocks at the foot of the Vindhya hills. From above, says the poet, it looks like the painted lines on an elephant’s side.', mr: 'विंध्याच्या पायथ्याच्या खडकांवर नदी फुटून वाहते. वरून पाहिले तर हत्तीच्या अंगावर काढलेल्या नक्षीसारखी दिसते, असे कवी म्हणतो.' } },
  { id: 'vidisha', at: [77.8, 23.55], name: { en: 'Vidiśā', mr: 'विदिशा' }, now: { en: 'on the Betwā, near Sāñcī', mr: 'बेतवा नदीकाठी, सांचीजवळ' }, dx: 16, dy: 0,
    text: { en: 'A famous capital. The cloud should drink from the Vetravatī, whose ripples are like knitted brows on a lovely face.', mr: 'प्रसिद्ध राजधानी. इथे ढगाने वेत्रवतीचे पाणी प्यावे. तिच्या लाटा म्हणजे सुंदर चेहऱ्यावरच्या चढलेल्या भुवयाच.' } },
  { id: 'ujjayini', at: [75.78, 23.18], name: { en: 'Ujjayinī', mr: 'उज्जयिनी' }, now: { en: 'Ujjain, on the Śiprā', mr: 'शिप्रेकाठचे उज्जैन' }, dx: -14, dy: 0, anchor: 'end',
    text: { en: 'It is out of your way, says the yakṣa, but do not miss it. It is a shining piece of heaven. Wait at the temple of Mahākāla until evening, and let your thunder be the drum at worship.', mr: 'वाट थोडी वाकडी होईल, पण उज्जयिनी चुकवू नकोस, असे यक्ष सांगतो. ती म्हणजे स्वर्गाचा एक झळाळता तुकडाच! संध्याकाळपर्यंत महाकालाच्या मंदिरापाशी थांब, आणि तुझ्या गडगडाटाला आरतीचा नगारा होऊ दे.' } },
  { id: 'chambal', at: [75.7, 24.75], name: { en: 'Carmaṇvatī', mr: 'चर्मण्वती' }, now: { en: 'the river Chambal', mr: 'चंबळ नदी' }, dx: 12, dy: -12,
    text: { en: 'As the dark cloud bends to drink, those who fly above will see the thin white river as a string of pearls with one big sapphire in the middle.', mr: 'काळा ढग पाणी प्यायला वाकेल, तेव्हा वरून पाहणाऱ्यांना नदीची पांढरी रेघ मोत्यांच्या सरीसारखी दिसेल, आणि मध्ये ढगाचा एकच मोठा नीलमणी.' } },
  { id: 'kurukshetra', at: [76.85, 29.97], name: { en: 'Kurukṣetra', mr: 'कुरुक्षेत्र' }, now: { en: 'in Haryana', mr: 'हरियाणात' }, dx: -14, dy: 0, anchor: 'end',
    text: { en: 'The field of the great war. Here Arjuna rained arrows on the faces of kings, as you rain on lotuses.', mr: 'महायुद्धाचे रणांगण. तू जसा कमळांवर पाऊस पाडतोस, तसा अर्जुनाने इथे राजांच्या मुखांवर बाणांचा पाऊस पाडला होता.' } },
  { id: 'kanakhala', at: [78.15, 29.75], name: { en: 'Kanakhala', mr: 'कनखल' }, now: { en: 'at Haridwar', mr: 'हरिद्वारजवळ' }, dx: 14, dy: 14,
    text: { en: 'The Gaṅgā comes down from the mountains here. Her foam is her laughter at Pārvatī, who is frowning because the river holds on to Śiva’s hair.', mr: 'इथे गंगा डोंगरांतून खाली उतरते. शिवाच्या जटांना धरून बसलेल्या गंगेकडे पार्वती रागाने पाहते, आणि गंगा फेसातून खळखळून हसते.' } },
  { id: 'kailasa', at: [81.3, 31.07], name: { en: 'Kailāsa', mr: 'कैलास' }, now: { en: 'in Tibet', mr: 'तिबेटमध्ये' }, dx: -18, dy: -14, anchor: 'end',
    text: { en: 'A white peak that serves the goddesses as a mirror. It stands there, says the poet, like Śiva’s laughter piled up day after day.', mr: 'देवींनी आरसा म्हणून वापरावे असे शुभ्र शिखर. रोज थोडे थोडे साठत गेलेले शिवाचे हास्यच जणू, असे कवी म्हणतो.' } },
  { id: 'alaka', at: [82.1, 30.3], name: { en: 'Alakā', mr: 'अलका' }, now: { en: 'a city of the imagination', mr: 'कल्पनेतली नगरी' }, dx: 0, dy: 30, anchor: 'middle',
    text: { en: 'The city of the yakṣas, where all seasons bloom together. His wife is there, counting the days with flowers. Tell her that I am alive, he says, and that four months will pass.', mr: 'यक्षांची नगरी. इथे सगळे ऋतू एकदमच फुलतात. त्याची पत्नी फुलांनी दिवस मोजत बसली आहे. तिला सांग, मी जिवंत आहे; आता फक्त चार महिने राहिले.' } },
];

const place = ([lon, lat]: [number, number]): [number, number] => [Math.round((lon - 73.4) * 38), Math.round((32 - lat) * 30 + 16)];
const trace = (points: [number, number][]) => points.map((p) => place(p).join(',')).join(' ');

const RIVERS: [number, number][][] = [
  [[82, 22.8], [80, 23.15], [78.4, 22.8], [76.4, 22.25], [74, 21.9]],
  [[79, 30.9], [78.15, 29.9], [78.2, 28.5], [79.8, 27.1], [81.8, 25.4], [82.6, 25.2]],
  [[78.4, 31], [77.4, 30.2], [77.2, 28.6], [77.9, 27.2], [79, 26.5], [81.8, 25.4]],
  [[75.6, 22.7], [75.6, 24.7], [76.6, 25.8], [78, 26.8], [79.1, 26.5]],
];
const PEAKS: [number, number][] = [[77.6, 31.2], [78.7, 31.1], [79.7, 30.7], [80.6, 30.4], [81.3, 31.2]];

export default function CloudRoute() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const stop = STOPS[selected];
  const [cx, cy] = place(stop.at);

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg cloud-map" viewBox="0 0 366 376" aria-hidden="true">
          {RIVERS.map((r) => <polyline key={r[0].join()} points={trace(r)} className="cloud-river" />)}
          {PEAKS.map((p) => {
            const [x, y] = place(p);
            return <path key={p.join()} d={`M${x - 15} ${y + 12} L${x} ${y - 13} L${x + 15} ${y + 12} Z`} className="cloud-peak" />;
          })}
          <polyline points={trace(STOPS.map((s) => s.at))} className="day-path" />
          {STOPS.map((s, i) => {
            const [x, y] = place(s.at);
            return (
              <g key={s.id} className="wheel-season" onClick={() => setSelected(i)}>
                <circle cx={x} cy={y} r={16} fill="transparent" />
                <circle cx={x} cy={y} r={5.5} className={i <= selected ? 'cloud-stop is-past' : 'cloud-stop'} />
                <text x={x + (s.dx ?? 0)} y={y + (s.dy ?? 0) + 5} textAnchor={s.anchor ?? 'start'} className={i === selected ? 'is-on' : undefined}>{s.name[lang]}</text>
              </g>
            );
          })}
          <g className="cloud-here" style={{ transform: `translate(${cx}px, ${cy - 20}px)` }}>
            <path d="M-21 8 C-31 8 -30 -5 -20 -5 C-19 -15 -4 -17 0 -9 C8 -16 20 -9 18 -2 C29 -1 28 9 18 8 Z" />
          </g>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'थांबा निवडा' : 'Choose a stop'}>
            {STOPS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {s.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel cloud-panel" aria-live="polite">
            <h3>{stop.name[lang]} <span>{stop.now[lang]}</span></h3>
            <p>{stop.text[lang]}</p>
          </div>
          {selected < STOPS.length - 1 && (
            <button type="button" className="cipher-back" onClick={() => setSelected(selected + 1)}>
              {mr ? `पुढचा थांबा: ${STOPS[selected + 1].name.mr}` : `Next stop: ${STOPS[selected + 1].name.en}`}
            </button>
          )}
        </div>
      </div>
      <figcaption>
        {mr
          ? 'मेघदूतातले काही मोजके थांबे, साधारण जागी दाखवलेले. नद्या ढोबळ रेघांनी काढल्या आहेत. काही ठिकाणे नेमकी कोणती, यावर मतभेद आहेत. मल्लिनाथांच्या मते रामगिरी म्हणजे चित्रकूट.'
          : 'A few stops from the Meghadūta, at roughly their real positions, with rivers sketched in. Some identifications are disputed: the commentator Mallinātha took Rāmagiri to be Citrakūṭa.'}
      </figcaption>
    </figure>
  );
}
