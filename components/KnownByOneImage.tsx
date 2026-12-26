'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const ink = { fill: 'none', stroke: 'var(--maroon)', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const LAMP = (
  <>
    <path d="M20 200 H340 M44 200 V96 H92 V200 M116 200 V84 H164 V200 M236 200 V92 H284 V200" {...ink} />
    <path d="M44 96 L68 72 L92 96 M116 84 L140 60 L164 84 M236 92 L260 68 L284 92" {...ink} />
    <path d="M116 84 L140 60 L164 84 V200 H116 Z" fill="var(--gold)" fillOpacity={0.35} />
    <circle cx={200} cy={136} r={42} fill="var(--gold)" fillOpacity={0.22} />
    <circle cx={200} cy={136} r={24} fill="var(--gold)" fillOpacity={0.35} />
    <path d="M200 116 C212 132 210 146 200 148 C190 146 188 132 200 116 Z" fill="var(--maroon)" />
    <path d="M182 152 H218 L210 164 H190 Z M200 164 V200" {...ink} />
  </>
);

const PARASOL = (
  <>
    <path d="M20 200 H340" {...ink} />
    <path d="M100 74 C120 26 240 26 260 74 C246 66 234 66 220 74 C206 66 194 66 180 74 C166 66 154 66 140 74 C126 66 114 66 100 74 Z" fill="var(--gold)" fillOpacity={0.5} stroke="var(--gold)" strokeWidth={2} />
    <path d="M180 74 C186 100 172 120 182 148" stroke="var(--gold)" strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" fill="none" />
    {[60, 120, 180, 240, 300].map((x) => (
      <path key={x} d={`M${x} 200 V178 M${x} 180 C${x - 26} 178 ${x - 24} 160 ${x - 16} 156 C${x - 12} 166 ${x - 6} 170 ${x} 180 C${x + 6} 170 ${x + 12} 166 ${x + 16} 156 C${x + 24} 160 ${x + 26} 178 ${x} 180 C${x - 10} 166 ${x - 6} 152 ${x} 146 C${x + 6} 152 ${x + 10} 166 ${x} 180`} {...ink} />
    ))}
  </>
);

const BELLS = (
  <>
    <path d="M20 200 H340" {...ink} />
    <path d="M70 200 C84 130 122 72 180 62 C238 72 276 130 290 200 Z" fill="var(--maroon)" fillOpacity={0.22} stroke="var(--maroon)" strokeWidth={2} />
<path d="M152 118 C118 100 104 128 112 158 C126 164 142 156 150 142 M208 118 C242 100 256 128 248 158 C234 164 218 156 210 142" {...ink} />
    <path d="M150 124 C156 100 204 100 210 124 C212 144 196 146 194 162 C192 178 198 186 208 184 M150 124 C148 144 166 146 168 164 C170 188 184 200 206 196" {...ink} />
    <path d="M160 146 C152 158 144 164 136 164 M200 146 C208 158 216 164 224 164" {...ink} stroke="var(--rule-strong)" strokeWidth={4} />
    <circle cx={165} cy={126} r={2.5} fill="var(--maroon)" /><circle cx={195} cy={126} r={2.5} fill="var(--maroon)" />
    <path d="M180 62 L52 112 M180 62 L308 112" {...ink} strokeDasharray="4 5" />
    <circle cx={46} cy={130} r={22} fill="var(--gold)" fillOpacity={0.75} stroke="var(--gold)" strokeWidth={2} />
    <circle cx={314} cy={130} r={22} fill="var(--paper-elev)" stroke="var(--rule-strong)" strokeWidth={2} />
  </>
);

const RIVERS = (
  <>
    <path d="M26 24 C80 80 130 96 180 120 C220 140 270 160 334 176" stroke="var(--rule-strong)" strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M26 24 C80 80 130 96 180 120 C220 140 270 160 334 176" stroke="var(--paper-elev)" strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M334 24 C290 70 240 96 180 124 C220 146 270 168 334 184" stroke="var(--ink-soft)" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M30 178 C70 158 100 160 140 176 M50 194 C84 180 110 182 140 194" {...ink} strokeOpacity={0.5} />
  </>
);

const LOTUS = (
  <>
    <path d="M30 186 C90 176 150 194 210 184 C260 176 300 190 332 184" {...ink} />
    <path d="M180 184 C120 178 92 138 98 106 C126 112 142 126 152 142 C146 104 160 70 180 50 C200 70 214 104 208 142 C218 126 234 112 262 106 C268 138 240 178 180 184 Z" fill="var(--rasa-bibhatsa)" fillOpacity={0.9} stroke="var(--maroon)" strokeWidth={2} />
    <path d="M180 184 C164 156 160 120 180 82 C200 120 196 156 180 184 Z M152 142 C156 162 166 176 180 184 M208 142 C204 162 194 176 180 184" fill="none" stroke="var(--paper-elev)" strokeWidth={1.5} />
  </>
);

const POETS: { id: string; name: Text; by: Text; deva: string; text: Text; cite: Text; art: ReactNode }[] = [
  {
    id: 'lamp', name: { en: 'The lamp', mr: 'दीपशिखा' }, by: { en: 'Kālidāsa', mr: 'कालिदास' }, art: LAMP,
    deva: 'संचारिणी दीपशिखेव रात्रौ\nयं यं व्यतीयाय पतिंवरा सा ।',
    text: { en: 'A princess walks past the kings who hope to be chosen. Each face lights up as she comes and darkens when she has gone by, like houses on a street when someone passes at night with a lamp.', mr: 'राजकन्या वर निवडायला निघाली आहे. ती जवळ येते तसा प्रत्येक राजाचा चेहरा उजळतो, आणि पुढे गेली की काळवंडतो. रात्री कोणी दिवा घेऊन रस्त्यावरून जाताना दुतर्फा घरे जशी उजळतात आणि विझतात, तसे.' },
    cite: { en: 'Raghuvaṃśa 6.67', mr: 'रघुवंश ६.६७' },
  },
  {
    id: 'parasol', name: { en: 'The parasol', mr: 'आतपत्र' }, by: { en: 'Bhāravi', mr: 'भारवी' }, art: PARASOL,
    deva: 'वात्याभिर्वियति विवर्तितः समन्ताद्\nआधत्ते कनकमयातपत्रलक्ष्मीम् ॥',
    text: { en: 'A whirlwind lifts the pollen from a bank of lotuses. It spins and spreads in the sky, and for a moment a golden parasol hangs over the mountain.', mr: 'वावटळ येते आणि कमळांच्या वनातला पराग उचलते. तो आकाशात गरगरत पसरतो, आणि क्षणभर पर्वतावर कोणी सोन्याची छत्री धरली आहे असे वाटते.' },
    cite: { en: 'Kirātārjunīya 5.39', mr: 'किरातार्जुनीय ५.३९' },
  },
  {
    id: 'bell', name: { en: 'The bells', mr: 'घंटा' }, by: { en: 'Māgha', mr: 'माघ' }, art: BELLS,
    deva: 'वहति गिरिरयं विलम्बिघण्टा-\nद्वयपरिवारितवारणेन्द्रलीलाम् ॥',
    text: { en: 'It is dawn on Mount Raivataka. The sun is rising on one side and the full moon is setting on the other. The mountain stands between them like a great elephant with a bell hanging on each side.', mr: 'रैवतक पर्वतावरची पहाट. एका बाजूला सूर्य उगवतो आहे, दुसऱ्या बाजूला चंद्र मावळतो आहे. मधला पर्वत दिसतो तो दोन्ही अंगांना घंटा लोंबणाऱ्या हत्तीसारखा.' },
    cite: { en: 'Śiśupālavadha 4.20', mr: 'शिशुपालवध ४.२०' },
  },
  {
    id: 'yamuna', name: { en: 'The Yamunā', mr: 'यमुना' }, by: { en: 'Trivikrama', mr: 'त्रिविक्रम' }, art: RIVERS,
    deva: 'यमुना-त्रिविक्रम',
    text: { en: 'Trivikramabhaṭṭa described early morning, when darkness and first light meet in the sky, as the dark Yamunā joining the white Gaṅgā. Readers began to call him “Yamunā Trivikrama”. He was at the Rāṣṭrakūṭa court in the Deccan.', mr: 'पहाटे आकाशात अंधार आणि उजेड एकमेकांत मिसळतात. त्रिविक्रमभट्टाला त्यात दिसल्या पांढऱ्या गंगेला मिळणाऱ्या काळ्या यमुनेच्या लाटा. तेव्हापासून लोक त्याला ‘यमुना-त्रिविक्रम’ म्हणू लागले. तो आपल्याकडचाच, राष्ट्रकूटांच्या दरबारातला कवी.' },
    cite: { en: 'Nalacampū, by tradition', mr: 'नलचंपू, परंपरेनुसार' },
  },
  {
    id: 'lotus', name: { en: 'The blue lotus', mr: 'नीलकमळ' }, by: { en: 'Vijjakā', mr: 'विज्जका' }, art: LOTUS,
    deva: 'नीलोत्पलदलश्यामां विज्जकां मामजानता ।\nवृथैव दण्डिना प्रोक्तं सर्वशुक्ला सरस्वती ॥',
    text: { en: 'She chose her own picture. “I am Vijjakā, dark as the petal of a blue lotus. Daṇḍin had not met me, or he would not have said that Sarasvatī is all white.”', mr: 'हिने आपली प्रतिमा स्वतःच निवडली. ‘मी विज्जका, नीलकमळाच्या पाकळीसारखी सावळी. दंडीला मी माहीत नव्हते. म्हणून तर तो सरस्वतीला संपूर्ण गोरी म्हणून बसला!’' },
    cite: { en: 'Quoted in Śārṅgadhara’s anthology, 14th c.', mr: 'शार्ङ्गधराच्या १४व्या शतकातल्या संग्रहातून' },
  },
];

export default function KnownByOneImage() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const poet = POETS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg known-art" viewBox="0 0 360 220" aria-hidden="true">{poet.art}</svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'कवी निवडा' : 'Choose a poet'}>
            {POETS.map((p, i) => (
              <button key={p.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {p.by[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel known-panel" aria-live="polite">
            <h3>{poet.by[lang]} <span>{poet.name[lang]}</span></h3>
            <p className="known-text">{poet.text[lang]}</p>
            <p className="known-deva deva-only" lang="sa">{poet.deva}</p>
            <p className="poem-cite">{poet.cite[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'एका श्लोकातल्या प्रतिमेवरून कवीला टोपणनाव देण्याची जुनी प्रथा होती: दीपशिखा-कालिदास, आतपत्र-भारवी, घंटा-माघ. विज्जकेने मात्र आपली ओळख स्वतःच करून दिली. चित्रे आणि मराठी भावार्थ आमचे.'
          : 'Tradition gave poets nicknames from a single verse: Lamp Kālidāsa, Parasol Bhāravi, Bell Māgha. Vijjakā’s description is her own. The drawings and the free translations are ours.'}
      </figcaption>
    </figure>
  );
}
