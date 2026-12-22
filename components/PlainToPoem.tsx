'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const ink = { fill: 'none', stroke: 'var(--maroon)', strokeWidth: 2, strokeLinecap: 'round' as const };

const TREE = (
  <>
    <path d="M20 190 H340" {...ink} />
    <path d="M180 190 C176 150 184 130 180 96 M180 130 C160 112 146 104 132 72 M180 112 C200 96 214 88 226 56 M152 98 C140 96 126 98 114 92 M206 82 C220 82 234 78 246 82 M180 96 C178 74 184 62 180 40" {...ink} strokeWidth={3.5} />
    <circle cx={270} cy={58} r={22} fill="var(--gold)" fillOpacity={0.45} />
  </>
);

const LAMP = (
  <>
    <path d="M20 190 H340" {...ink} />
    {[36, 108, 252].map((x, i) => (
      <path key={x} d={`M${x} 190 V104 q26 -30 52 0 V190 Z`} fill="var(--maroon)" fillOpacity={i === 1 ? 0.3 : 0.6} stroke="var(--maroon)" strokeWidth={1.5} />
    ))}
    <circle cx={206} cy={112} r={54} fill="var(--gold)" fillOpacity={0.22} />
    <circle cx={206} cy={112} r={30} fill="var(--gold)" fillOpacity={0.4} />
    <path d="M206 84 C196 100 194 112 206 122 C218 112 216 100 206 84 Z" fill="var(--gold)" stroke="var(--maroon)" strokeWidth={1.5} />
    <path d="M190 126 H222 L214 138 H198 Z M206 138 V190" fill="var(--maroon)" stroke="var(--maroon)" strokeWidth={2} />
  </>
);

const LOTUS = (
  <>
    {[-64, -42, -21, 0, 21, 42, 64].map((d) => (
      <path key={d} d="M180 156 C158 122 160 78 180 50 C200 78 202 122 180 156 Z" transform={`rotate(${d} 180 156)`} fill="var(--gold)" fillOpacity={0.32} stroke="var(--maroon)" strokeWidth={1.5} />
    ))}
    <path d="M180 156 C184 176 174 190 180 212" {...ink} />
    <path d="M268 176 C262 190 266 204 280 206 C292 200 290 184 268 176 Z" fill="var(--gold)" fillOpacity={0.32} stroke="var(--maroon)" strokeWidth={1.5} />
  </>
);

const WAYS: { id: string; name: Text; plain: Text; poem: string; means: Text; how: Text; cite: Text; art: ReactNode }[] = [
  {
    id: 'sound', name: { en: 'By sound', mr: 'नादातून' }, art: TREE,
    plain: { en: 'A dry tree stands ahead.', mr: 'पुढे एक वाळलेले झाड उभे आहे.' },
    poem: 'नीरसतरुरिह विलसति पुरतः',
    means: { en: 'Here before us a sapless tree stands in its glory.', mr: 'इथे समोरच एक नीरस तरू शोभून दिसतो आहे.' },
    how: { en: 'The plain Sanskrit, “śuṣko vṛkṣas tiṣṭhaty agre”, crackles with hard sounds. The poet says the same thing in soft ones, and even a dead tree turns graceful.', mr: 'साध्या वाक्यात, ‘शुष्को वृक्षस्तिष्ठत्यग्रे’ मध्ये, खडखडणारी अक्षरे आहेत. कवी तेच मऊ अक्षरांत सांगतो, आणि वाळलेले झाडही देखणे वाटू लागते.' },
    cite: { en: 'From a popular story about the poet Bāṇa’s sons', mr: 'बाणभट्टाच्या मुलांबद्दलची लोकप्रिय गोष्ट' },
  },
  {
    id: 'picture', name: { en: 'By a picture', mr: 'उपमेतून' }, art: LAMP,
    plain: { en: 'Each king she passed by lost heart.', mr: 'ती ज्याला ओलांडून गेली, तो राजा हिरमुसला.' },
    poem: 'सञ्चारिणी दीपशिखेव रात्रौ\nयं यं व्यतीयाय पतिंवरा सा ।\nनरेन्द्रमार्गाट्ट इव प्रपेदे\nविवर्णभावं स स भूमिपालः ॥',
    means: { en: 'She moved like a lamp-flame through the night. Each king she passed turned dim, as a mansion on the highway does once the light has gone by.', mr: 'रात्री फिरणाऱ्या दिव्याच्या ज्योतीसारखी ती पुढे सरकत होती. ज्याला ओलांडून जाई, तो राजा फिका पडे; दिवा पुढे गेल्यावर राजमार्गावरचा वाडा अंधारात बुडावा, तसा.' },
    how: { en: 'Princess Indumatī is choosing a husband. One comparison gives us her beauty, the hope on each face and the darkness after it.', mr: 'राजकन्या इंदुमती स्वयंवरात वर निवडते आहे. तिचे सौंदर्य, प्रत्येक राजाच्या चेहऱ्यावरची आशा आणि मग आलेला काळोख, हे सगळे एकाच उपमेत येते.' },
    cite: { en: 'Kālidāsa, Raghuvaṃśa 6.67', mr: 'कालिदास, रघुवंश ६.६७' },
  },
  {
    id: 'silence', name: { en: 'By leaving it unsaid', mr: 'न बोलता' }, art: LOTUS,
    plain: { en: 'Pārvatī felt shy, and very happy.', mr: 'पार्वती लाजली, आणि मनातून खूप आनंदली.' },
    poem: 'एवं वादिनि देवर्षौ पार्श्वे पितुरधोमुखी ।\nलीलाकमलपत्राणि गणयामास पार्वती ॥',
    means: { en: 'While the divine sage was speaking, Pārvatī, at her father’s side with her face lowered, counted the petals of the lotus she was playing with.', mr: 'देवर्षी असे बोलत असताना, वडिलांच्या शेजारी मान खाली घालून उभी असलेली पार्वती हातातल्या कमळाच्या पाकळ्या मोजत राहिली.' },
    how: { en: 'The sage has come to arrange her marriage with Śiva. The poet never says “shy” or “happy”. He shows us her hands, and we understand.', mr: 'देवर्षी तिच्या आणि शिवाच्या लग्नाची बोलणी करायला आले आहेत. ‘लाज’ किंवा ‘आनंद’ हे शब्द कवी उच्चारतही नाही. तो फक्त तिचे हात दाखवतो, आणि आपल्याला सगळे कळते.' },
    cite: { en: 'Kālidāsa, Kumārasambhava 6.84', mr: 'कालिदास, कुमारसंभव ६.८४' },
  },
];

export default function PlainToPoem() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const way = WAYS[selected];

  return (
    <figure className="wheel">
      <div className="lotus-keys" role="group" aria-label={mr ? 'कवीची रीत निवडा' : 'Choose how the poet says it'}>
        {WAYS.map((w, i) => (
          <button key={w.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {w.name[lang]}
          </button>
        ))}
      </div>
      <div className="poem-stage" aria-live="polite">
        <div>
          <p className="cipher-cap">{mr ? 'साधी गोष्ट' : 'The plain fact'}</p>
          <p className="poem-plain">{way.plain[lang]}</p>
          <svg className="poem-art" viewBox="0 0 360 220" aria-hidden="true">{way.art}</svg>
        </div>
        <div className="poem-verse">
          <p className="cipher-cap">{mr ? 'कवी काय म्हणतो' : 'What the poet says'}</p>
          <p className="poem-deva" lang="sa">{way.poem}</p>
          <p className="poem-means">{way.means[lang]}</p>
          <p className="poem-how">{way.how[lang]}</p>
          <p className="poem-cite">{way.cite[lang]}</p>
        </div>
      </div>
    </figure>
  );
}
