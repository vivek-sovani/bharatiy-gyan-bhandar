'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['In love', 'सुंदर ते ध्यान उभे विटेवरी', '“How lovely he looks, standing on his brick, hands on his hips.” Tukā could look for hours.'],
    mr: ['प्रेमात', 'सुंदर ते ध्यान उभे विटेवरी', '‘कर कटावरी ठेवोनिया.’ बघत राहावे, आणि मन भरू नये, असे ते रूप.'] },
  { en: ['Among trees', 'वृक्षवल्ली आम्हां सोयरी वनचरे', '“Trees, creepers and wild animals are our kin.” He liked to sit alone on the hill of Bhaṇḍārā. Only it wasn’t alone at all.'],
    mr: ['रानात', 'वृक्षवल्ली आम्हां सोयरी वनचरे', 'ते भंडारा डोंगरावर एकटेच जाऊन बसत. पण एकटे कसले? झाडे, वेली, पक्षी, सगळे नातेवाईकच!'] },
  { en: ['Penniless', 'आम्हां घरी धन शब्दांचीच रत्ने', '“The wealth in our house is jewels of words.” His shop had gone bankrupt. This treasure nobody could seize.'],
    mr: ['कंगाल', 'आम्हां घरी धन शब्दांचीच रत्ने', 'दुकानाचे दिवाळे निघाले होते. पण हे धन कोणताही सावकार जप्त करू शकत नव्हता.'] },
  { en: ['Blunt', 'जे का रंजले गांजले', '“Who takes the beaten and the broken for his own, him call a saint.” No robe, no rosary, no title: just this one test.'],
    mr: ['रोखठोक', 'जे का रंजले गांजले', '‘त्यासी म्हणे जो आपुले, तोचि साधु ओळखावा.’ भगवे कपडे नाहीत, माळ नाही, पदवी नाही. परीक्षा एवढीच.'] },
  { en: ['Full of joy', 'आनंदाचे डोही आनंद तरंग', '“In a pool of joy, waves of joy.” What had happened? He doesn’t say. The words just keep rippling.'],
    mr: ['आनंदात', 'आनंदाचे डोही आनंद तरंग', '‘आनंदचि अंग आनंदाचे.’ काय झाले होते? ते सांगत नाहीत. शब्द मात्र लाटांसारखे येतच राहतात.'] },
];

export default function PagesFromTheRiver() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg indra-svg" viewBox="0 0 290 210" aria-hidden="true">
          <path className="indra-water" d="M0 96C40 84 70 106 110 96S190 84 226 96S270 104 290 94V210H0Z" />
          {ITEMS.map((_, i) => (
            <g key={i} className={i === selected ? 'indra-page is-up' : 'indra-page'} transform={i === selected ? 'translate(145 52) rotate(-3)' : `translate(${34 + i * 55} ${146 + (i % 2) * 26}) rotate(${i * 9 - 18}) scale(.5)`}>
              <path className="indra-sheet" d="M-62 -36H62V36H-62Z" />
              {i === selected
                ? title.split(' ').reduce<string[]>((rows, w) => { const last = rows[rows.length - 1]; if (last !== undefined && (last + ' ' + w).length <= 15) rows[rows.length - 1] = last + ' ' + w; else rows.push(w); return rows; }, []).map((row, k, all) => <text key={k} className="indra-verse" y={6 + (k - (all.length - 1) / 2) * 20}>{row}</text>)
                : <path className="indra-lines" d="M-50 -20H50M-50 -6H50M-50 8H50M-50 22H18" />}
            </g>
          ))}
          <path className="indra-wave" d="M0 126C40 114 70 136 110 126S190 114 226 126S270 134 290 124M0 164C40 152 70 174 110 164S190 152 226 164S270 172 290 162M0 196C40 184 70 206 110 196S190 184 226 196S270 204 290 194" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'त्यांना आपली गाथा इंद्रायणीत बुडवायला लावली, आणि तेरा दिवसांनी ती वर आली, अशी कथा आहे. त्यातले एक पान बाहेर काढा!' : 'They made him throw his songs into the Indrayani, the legend says. After thirteen days they came up again. Fish one out!'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'मनःस्थिती निवडा' : 'Choose a mood'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel indra-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="indra-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'गाथेतल्या पाच अभंगांच्या सुरुवातीच्या ओळी. या चमत्काराचा एक सुंदर अर्थ सांगतात: अभंग लोकांना पाठच होते.'
          : 'Five opening lines from the Gāthā. The best-known explanation of the miracle: people knew the songs by heart.'}
      </figcaption>
    </figure>
  );
}
