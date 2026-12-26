'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['The quarrel', '“I am the greatest!” “No, I am!”', 'Brahmā and Viṣṇu quarrel. Suddenly a pillar of light stands between them.'],
    mr: ['भांडण', '‘मी मोठा!’ ‘नाही, मी!’', 'ब्रह्मा आणि विष्णू भांडतात. तेवढ्यात मध्ये उभा राहतो एक प्रकाशाचा स्तंभ.'] },
  { en: ['Up', 'Brahmā flies, as a goose', 'A thousand years, says the story. No top in sight.'],
    mr: ['वर', 'ब्रह्मा हंस होऊन उडतो', 'तो हजार वर्षे उडत राहतो, असे गोष्टीत सांगितले आहे. वरचे टोक दिसतच नाही.'] },
  { en: ['Down', 'Viṣṇu digs, as a boar', 'Just as long. No bottom.'],
    mr: ['खाली', 'विष्णू वराह होऊन खणतो', 'तेवढाच काळ. खालचे टोकही नाही.'] },
  { en: ['Two answers', '“I’ve found nothing.” “I’ve seen the top!”', 'Viṣṇu is honest. Brahmā tells a lie. That, some versions say, is why he has hardly any temples.'],
    mr: ['दोन उत्तरे', '‘मला सापडले नाही.’ ‘मी टोक पाहिले!’', 'विष्णू खरे सांगतो. ब्रह्मा खोटे बोलतो. म्हणूनच त्याची मंदिरे इतकी कमी, असे काही ठिकाणी सांगतात.'] },
  { en: ['The night', 'Mahāśivarātri', 'One night awake, in memory of the light that couldn’t be measured.'],
    mr: ['ती रात्र', 'महाशिवरात्र', 'ज्याचा अंत लागला नाही त्या प्रकाशाची आठवण म्हणून एक रात्र जागे राहायचे.'] },
];

export default function NoTopNoBottom() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg jyoti-svg" viewBox="0 0 260 230" aria-hidden="true">
          <rect className="fg-night" x="4" y="4" width="252" height="222" rx="14" /><rect className="jyoti-c" x="92" y="4" width="76" height="222" /><rect className="jyoti-b" x="108" y="4" width="44" height="222" /><rect className="jyoti-a" x="121" y="4" width="18" height="222" />
          {(selected === 0 || selected === 3) && <g><g className="jyoti-g"><circle cx="50" cy="104" r="13" /><path d="M26 176C26 132 36 120 50 120S74 132 74 176Z" /></g><g className="jyoti-v"><circle cx="210" cy="104" r="13" /><path d="M186 176C186 132 196 120 210 120S234 132 234 176Z" /></g></g>}
          {selected === 1 && <path className="jyoti-w" d="M30 70C44 62 52 72 60 78C66 62 60 44 70 38C80 34 84 42 82 46L92 48L82 52C76 60 78 84 68 92C54 100 34 92 22 78ZM40 72C36 56 26 46 16 42C22 60 28 70 36 78Z" />}
          {selected === 2 && <path className="jyoti-v" d="M186 170C196 152 226 150 236 166L242 174L236 176C240 190 228 196 222 192L214 200H208L210 190H196L190 200H184L186 186L174 196L170 190C178 186 182 178 186 170Z" />}
          {selected === 3 && <g><path className="jyoti-ok" d="M198 78L206 86L222 66" /><path className="jyoti-no" d="M40 66L60 86M60 66L40 86" /></g>}
          {selected === 4 && <g><path className="jyoti-w" d="M214 34a24 24 0 1 0 16 40a20 20 0 0 1 -16 -40Z" />{[36, 68, 192, 224].map((x) => <g key={x}><path className="fg-wood" d={`M${x - 14} 196H${x + 14}C${x + 12} 208 ${x + 6} 212 ${x} 212S${x - 12} 208 ${x - 14} 196Z`} /><path className="fg-fire" d={`M${x} 170C${x - 9} 184 ${x - 6} 194 ${x} 194S${x + 9} 184 ${x} 170Z`} /></g>)}</g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'सुरुवात नाही, शेवट नाही, असा प्रकाशस्तंभ: ज्योतिर्लिंग.' : 'A pillar of light without beginning or end: jyotirliṅga.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'टोक शोधा' : 'Search for the end'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel jyoti-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="jyoti-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'लिंगपुराण आणि शिवपुराणात ही गोष्ट थोड्या फरकाने येते.'
          : 'Told in the Liṅga- and Śiva-purāṇa, with differences.'}
      </figcaption>
    </figure>
  );
}
