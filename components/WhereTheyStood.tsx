'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { x: 44, y: 192, en: ['Cokhāmeḷā', 'Outside the gate', 'As a Mahār he was not allowed in. “The sugarcane is crooked, but its juice is not,” he sang. Today his memorial stands at the first step, and everybody passes it.'],
    mr: ['चोखामेळा', 'दाराबाहेर', 'महार म्हणून त्यांना आत प्रवेश नव्हता. ते गायले: ‘ऊस डोंगा, परी रस नोहे डोंगा.’ आज त्यांची समाधी नामदेव पायरीसमोरच आहे. सगळे तिथूनच आत जातात.'] },
  { x: 92, y: 192, en: ['Soyarābāī', 'Beside him', 'Cokhā’s wife asked: “You say the body is impure? Then tell me, who was ever born from a pure one?” Every body is born the same way.'],
    mr: ['सोयराबाई', 'त्यांच्या शेजारी', 'चोखोबांच्या पत्नी. त्यांनी विचारले: ‘देहासी विटाळ म्हणती सकळ’, पण विटाळावाचून कोणता देह जन्मला, ते सांगा! उत्तर आजही कोणाकडे नाही.'] },
  { x: 214, y: 192, en: ['Janābāī', 'At the grindstone', 'She worked in Nāmdev’s house. In her songs Viṭṭhal comes to her, grinds with her, and picks the lice from her hair.'],
    mr: ['जनाबाई', 'जात्यापाशी', 'त्या नामदेवांच्या घरी राबत. त्यांच्या अभंगांत विठ्ठलच त्यांच्याकडे येतो, दळू लागतो, आणि केसही विंचरून देतो.'] },
  { x: 236, y: 118, en: ['Muktābāī', 'Before a closed door', 'Her big brother Jñāneśvar, hurt, had locked himself in. The little sister stands outside: “ताटी उघडा ज्ञानेश्वरा”. Open the door!'],
    mr: ['मुक्ताबाई', 'बंद ताटीपुढे', 'मोठे भाऊ ज्ञानेश्वर दुखावून दार लावून बसले. धाकटी बहीण बाहेरून म्हणते: ‘ताटी उघडा ज्ञानेश्वरा.’ या अभंगांनाच ‘ताटीचे अभंग’ म्हणतात.'] },
  { x: 134, y: 92, en: ['Kānhopātrā', 'At the god’s feet', 'A courtesan’s daughter whom a sultan wanted for his palace. She fled to Viṭṭhal and died there, the legend tells. A tree in the temple recalls her.'],
    mr: ['कान्होपात्रा', 'देवाच्या पायाशी', 'गणिकेची मुलगी. सुलतानाने त्यांना बोलावले, तेव्हा त्यांनी विठ्ठलाकडे धाव घेतली आणि तिथेच प्राण सोडला, अशी कथा आहे. मंदिरातला एक वृक्ष आजही त्यांची आठवण करून देतो.'] },
];

export default function WhereTheyStood() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg daari-svg" viewBox="0 0 270 230" aria-hidden="true">
          <path className="daari-wall" d="M62 170V46H206V170H156M112 170H62" />
          <path className="daari-shrine" d="M104 110V62H164V110" />
          <path className="daari-steps" d="M112 176H156M108 182H160M104 188H164" />
          <path className="daari-god" d="M134 50A6 6 0 1 0 134.1 50M124 64H144L138 74L142 84H126L130 74Z" />
          <path className="daari-road" d="M10 212H260" />
          {ITEMS.map((it, i) => (
            <g key={i} className={i === selected ? 'daari-one is-now' : 'daari-one'} transform={`translate(${it.x} ${it.y})`}>
              <circle cy="-14" r="6" />
              <path d="M-9 12C-9 -4 9 -4 9 12Z" />
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'विठ्ठलापुढे सगळे सारखे. पण प्रत्येकाला उभे कुठे राहावे लागले?' : 'Before Viṭṭhal all are equal. But where did each of them have to stand?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'आवाज निवडा' : 'Choose a voice'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel daari-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="daari-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ही कल्पना आहे, पंढरपूरच्या मंदिराचा आराखडा नाही. जीवनकथा बहुतांशी परंपरेतून आलेल्या.'
          : 'A sketch of an idea, not a plan of the temple in Pandharpur. The life stories come largely from tradition.'}
      </figcaption>
    </figure>
  );
}
