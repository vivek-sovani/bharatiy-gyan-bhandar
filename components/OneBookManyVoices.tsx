'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['3.56', '“Where women are honoured, there the gods rejoice.”', 'Quoted in many speeches.'],
    mr: ['३.५६', '‘जिथे स्त्रियांचा सन्मान होतो, तिथे देव रमतात.’', 'भाषणांत हमखास येणारा श्लोक.'] },
  { en: ['9.3', '“A woman is never fit for independence.”', 'Father, husband, son: somebody is always to guard her. This stands in the same book.'],
    mr: ['९.३', '‘स्त्री स्वातंत्र्याला पात्र नाही.’', 'आधी वडील, मग नवरा, मग मुलगा तिचे रक्षण करणार. हेही त्याच पुस्तकात आहे.'] },
  { en: ['8.270', 'Harsh punishments for a śūdra', 'For the same insult a brahmin pays far less, or goes nearly free. People were measured by their birth.'],
    mr: ['८.२७०', 'शूद्राला कठोर शिक्षा', 'त्याच अपमानाला ब्राह्मणाला फार कमी शिक्षा. माणसाची किंमत जन्मावरून ठरवली जाई.'] },
  { en: ['10.63', '“Non-violence, truth, no theft, purity, self-control: dharma for all.”', 'And this for everybody, whatever their birth.'],
    mr: ['१०.६३', '‘अहिंसा, सत्य, अस्तेय, शौच, इंद्रियनिग्रह: सर्वांचा धर्म.’', 'आणि हे मात्र सगळ्यांसाठी, जन्म कोणताही असो.'] },
  { en: ['1927', 'A fire in Mahāḍ', 'On 25 December, at a gathering led by B. R. Ambedkar, the book was burnt, as a sign against untouchability.'],
    mr: ['१९२७', 'महाड येथे मनुस्मृतीचे दहन', '२५ डिसेंबरला डॉ. बाबासाहेब आंबेडकरांच्या नेतृत्वाखालील परिषदेत हा ग्रंथ जाळण्यात आला, अस्पृश्यतेचा निषेध म्हणून.'] },
];

export default function OneBookManyVoices() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg manubook-svg" viewBox="0 0 280 200" aria-hidden="true">
          <path className="fg-paper" d="M140 60C112 40 62 40 24 54V164C62 150 112 150 140 170C168 150 218 150 256 164V54C218 40 168 40 140 60Z" /><path className="fg-line" d="M140 60V170" />
          {selected === 0 && <path className="manubook-lotus" d="M82 130C60 122 56 100 64 88C70 94 74 98 76 104C74 88 78 78 82 72C86 78 90 88 88 104C90 98 94 94 100 88C108 100 104 122 82 130Z" />}
          {selected === 1 && <path className="fg-line" d="M170 76V136M186 74V134M202 74V134M218 76V136M164 86H226M164 126H226" />}
          {selected === 2 && <g className="fg-red"><path d="M52 118H112V126H52Z" transform="rotate(-14 82 122)" /><circle cx="54" cy="150" r="0" /><path d="M46 130H64L60 142H50ZM100 104H118L114 122H104Z" /></g>}
          {selected === 3 && <g className="fg-leaf">{[172, 190, 208, 226].map((x) => <g key={x}><circle cx={x} cy="96" r="7" /><path d={`M${x - 8} 136V112C${x - 8} 102 ${x + 8} 102 ${x + 8} 112V136Z`} /></g>)}</g>}
          {selected === 4 && <path className="fg-fire" d="M140 14C104 60 90 92 98 126C102 158 124 176 140 176S180 158 182 126C186 104 172 92 168 78C162 90 158 94 154 94C160 64 154 38 140 14Z" />}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'पाच ठिकाणी उघडून पाहा. पुस्तक तेच आहे.' : 'Open it at five places. It’s one and the same book.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'उघडा' : 'Turn to'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel manubook-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="manubook-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'थोडक्यात. श्लोकांचे क्रमांक प्रचलित आवृत्त्यांनुसार.'
          : 'Shortened. The verse numbers follow the usual editions.'}
      </figcaption>
    </figure>
  );
}
