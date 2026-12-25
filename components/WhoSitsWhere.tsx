'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const SEATS: { id: string; col: number; row: number; name: Text; god: string; title: Text; text: Text }[] = [
  { id: 'centre', col: 1, row: 1, name: { en: 'Centre', mr: 'मध्य' }, god: 'ब्रह्मा', title: { en: 'Leave it open', mr: 'मोकळे ठेवा' }, text: { en: 'Brahmā’s place. In old houses there is a courtyard here, with sky above it. Light and air reach every room, and the whole family meets.', mr: 'ही ब्रह्म्याची जागा. जुन्या वाड्यांत इथे चौक असतो, आणि वर आकाश. प्रत्येक खोलीला उजेड आणि वारा मिळतो, आणि घरातली सगळी माणसे इथेच एकत्र येतात.' } },
  { id: 'east', col: 2, row: 1, name: { en: 'East', mr: 'पूर्व' }, god: 'इन्द्र', title: { en: 'The morning door', mr: 'सकाळचे दार' }, text: { en: 'Indra, and the rising sun. Whoever opens a door here has light early and gentle warmth.', mr: 'इंद्र, आणि उगवता सूर्य. इथे दार असेल तर उजेड लवकर येतो, आणि ऊनही कोवळे.' } },
  { id: 'southeast', col: 2, row: 2, name: { en: 'South-east', mr: 'आग्नेय' }, god: 'अग्नि', title: { en: 'The kitchen', mr: 'स्वयंपाकघर' }, text: { en: 'The corner of Agni, the fire. The cook has morning sun. Where the wind blows mostly from the west, the smoke moves away from the house.', mr: 'अग्नीचा कोपरा. स्वयंपाक करणाऱ्याला सकाळचे ऊन मिळते. आणि वारा बहुतेक पश्चिमेकडून येत असेल, तर धूर घरात न शिरता बाहेर जातो.' } },
  { id: 'south', col: 1, row: 2, name: { en: 'South', mr: 'दक्षिण' }, god: 'यम', title: { en: 'Few windows', mr: 'खिडक्या कमी' }, text: { en: 'Yama, the lord of the dead, lives here. People feared this side. It also gets the most sun through the year, and a thick wall does no harm.', mr: 'इथे यम राहतो. या दिशेची लोकांना भीती वाटे. आणि वर्षभर सर्वांत जास्त ऊनही इकडूनच येते, म्हणून जाड भिंत असलेली बरी.' } },
  { id: 'southwest', col: 0, row: 2, name: { en: 'South-west', mr: 'नैऋत्य' }, god: 'निर्ऋति', title: { en: 'Heavy things', mr: 'जड वस्तू' }, text: { en: 'Nirṛti, the goddess of misfortune. Put stores and heavy things here, say the books. The feet of the Vāstu-puruṣa lie in this corner.', mr: 'निर्ऋती, म्हणजे दुर्दैवाची देवता. कोठार आणि जड सामान इथे ठेवा, असे ग्रंथ सांगतात. वास्तुपुरुषाचे पाय याच कोपऱ्यात आहेत.' } },
  { id: 'west', col: 0, row: 1, name: { en: 'West', mr: 'पश्चिम' }, god: 'वरुण', title: { en: 'The evening side', mr: 'संध्याकाळची बाजू' }, text: { en: 'Varuṇa, lord of the waters. In much of western India the monsoon really does come from here.', mr: 'जलदेवता वरुण. पश्चिम भारतात मोसमी पाऊस खरोखरच इकडून येतो.' } },
  { id: 'northwest', col: 0, row: 0, name: { en: 'North-west', mr: 'वायव्य' }, god: 'वायु', title: { en: 'Grain and guests', mr: 'धान्य आणि पाहुणे' }, text: { en: 'Vāyu, the wind. What should not stay for ever is put here: grain to be dried, cattle, and guests!', mr: 'वायू, म्हणजे वारा. जे कायम राहायला नको ते इथे ठेवतात: वाळवायचे धान्य, जनावरे, आणि पाहुणे!' } },
  { id: 'north', col: 1, row: 0, name: { en: 'North', mr: 'उत्तर' }, god: 'कुबेर', title: { en: 'The treasury', mr: 'तिजोरी' }, text: { en: 'Kubera guards the wealth. In India the north side is the coolest and has even light, and that suits stores and desks.', mr: 'संपत्तीचा रखवालदार कुबेर. भारतात उत्तरेची बाजू सर्वांत थंड असते आणि उजेडही सारखा असतो. कोठाराला आणि लिहिण्याच्या जागेला ती सोयीची.' } },
  { id: 'northeast', col: 2, row: 0, name: { en: 'North-east', mr: 'ईशान्य' }, god: 'ईशान', title: { en: 'Water and prayer', mr: 'पाणी आणि देवघर' }, text: { en: 'The corner of Īśāna, a form of Śiva. The head of the Vāstu-puruṣa lies here, and so this place is kept clean, for the shrine or the well.', mr: 'ईशान, म्हणजे शिवाचे एक रूप, याचा कोपरा. वास्तुपुरुषाचे डोके इथे आहे, म्हणून ही जागा स्वच्छ ठेवतात. इथे देवघर असते, किंवा विहीर.' } },
];

const LINES = Array.from({ length: 10 }, (_, i) => i * 30);

export default function WhoSitsWhere() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = SEATS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vastu-svg" viewBox="-20 -34 310 324" aria-hidden="true">
          <rect className="vastu-plot" width={270} height={270} />
          <rect className="vastu-seat" x={now.col * 90} y={now.row * 90} width={90} height={90} />
          <path className="vastu-grid" d={LINES.map((n) => `M${n} 0 V270 M0 ${n} H270`).join(' ')} />
          <g className="vastu-man">
            <circle cx={232} cy={38} r={22} />
            <path d="M214 56 C190 62 170 60 148 40 L122 62 M214 56 C208 80 210 100 230 122 L208 148 M214 56 C180 84 140 124 110 160 M110 160 C80 150 60 160 44 188 L34 236 M110 160 C120 190 110 210 82 226 L34 236" />
          </g>
          <text className="vastu-label" x={135} y={-12} textAnchor="middle">{mr ? 'उत्तर ↑' : 'north ↑'}</text>
          <text className="vastu-god deva-only" lang="sa" x={now.col * 90 + 45} y={now.row * 90 + 52} textAnchor="middle">{now.god}</text>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'जागा निवडा' : 'Choose a place'}>
            {SEATS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel vastu-panel" aria-live="polite">
            <p className="saints-when">{now.god}</p>
            <h3>{now.title[lang]}</h3>
            <p className="vastu-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '९ × ९ = ८१ चौरस. पूर्ण आराखड्यात ४५ देवता असतात, इथे फक्त दिशांचे रक्षक आणि ब्रह्मा दाखवले आहेत. ऊन-वाऱ्याची कारणे आमची, आणि ती जागेप्रमाणे बदलतात.'
          : '9 × 9 = 81 squares. The full plan seats 45 deities. Shown here are only the guardians of the directions and Brahmā. The reasons of sun and wind are ours, and they differ from place to place.'}
      </figcaption>
    </figure>
  );
}
