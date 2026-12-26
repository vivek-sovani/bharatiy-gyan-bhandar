'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STEPS: { name: Text; title: Text; verse: string; text: Text }[] = [
  { name: { en: 'Sorrow', mr: 'दुःख' }, title: { en: 'Its name is Begampurā', mr: 'नाव आहे बेगमपुरा' }, verse: 'बेगम पुरा सहर को नाउ ।\nदूखु अंदोहु नही तिहि ठाउ ॥', text: { en: '“The city’s name is Begam-purā, the place without grief. There is no pain there, and no worry.” The clouds lift.', mr: '‘बे-गम’ म्हणजे जिथे दुःख नाही. “या शहराचे नाव बेगमपुरा. तिथे ना दुःख, ना चिंता.” ढग दूर होतात.' } },
  { name: { en: 'Tax', mr: 'कर' }, title: { en: 'The toll table goes', mr: 'जकात नाका गेला' }, verse: 'नां तसवीस खिराजु न मालु ।\nखउफु न खता न तरसु जवालु ॥', text: { en: '“No tax is taken and no tribute. There is no fear, no blame and no dread of ruin.” A man who sold shoes for a living knew what a toll was.', mr: '“तिथे कर नाही, खंडणी नाही. भीती नाही, दोष नाही, सर्वनाशाची धास्ती नाही.” जोडे विकून पोट भरणाऱ्यांना जकात म्हणजे काय, ते नीट ठाऊक होते.' } },
  { name: { en: 'Rank', mr: 'उच्चनीच' }, title: { en: 'The houses stand level', mr: 'घरे समान उंचीची झाली' }, verse: 'काइमु दाइमु सदा पातिसाही ।\nदोम न सेम एक सो आही ॥', text: { en: '“That kingdom stands for ever. Nobody is second there, or third. All are one.”', mr: '“तिथले राज्य कायमचे आहे. तिथे कोणी दुय्यम नाही, कोणी तिय्यम नाही. सगळे एकसारखे.”' } },
  { name: { en: 'Barriers', mr: 'अडसर' }, title: { en: 'The gate stands open', mr: 'दरवाजा उघडला' }, verse: 'तिउ तिउ सैल करहि जिउ भावै ।\nमहरम महल न को अटकावै ॥', text: { en: '“People stroll wherever they please. They know the palace, and no one stops them.” In the Banaras of his day many streets and wells were closed to his caste.', mr: '“मनाला येईल तिकडे लोक फिरतात. राजवाड्याशीही ओळख, आणि कोणी अडवत नाही.” त्यांच्या काळच्या काशीत त्यांच्या जातीच्या लोकांना कितीतरी रस्त्यांवर आणि विहिरींवर मनाई होती.' } },
  { name: { en: 'Strangers', mr: 'परकेपणा' }, title: { en: '“My fellow citizen is my friend”', mr: '“जो इथला, तो माझा मित्र”' }, verse: 'कहि रविदास खलास चमारा ।\nजो हम सहरी सु मीतु हमारा ॥', text: { en: '“So says Ravidās, the Camār, now free: whoever shares this city with me is my friend.” He gives his caste openly, right beside the word “free”.', mr: '“मुक्त झालेला रविदास चांभार म्हणतो: जो आमच्या शहरात राहतो, तो आमचा मित्र.” आपली जात ते लपवत नाहीत. ‘मुक्त’ या शब्दाशेजारीच सांगतात.' } },
];

const HOUSES: [number, number][] = [[62, 34], [98, 96], [230, 58], [266, 118]];

export default function CityWithoutSorrow() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [step, setStep] = useState(0);
  const now = STEPS[step];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg begam-svg" viewBox="0 0 360 290" aria-hidden="true">
          <circle className="begam-sun" cx={180} cy={62} r={30} />
          {step === 0 && <path className="begam-cloud" d="M112 92 C96 92 94 72 112 70 C114 48 146 44 154 62 C170 50 192 58 190 74 C206 74 208 92 192 92 Z" />}
          {HOUSES.map(([x, h]) => {
            const height = step >= 2 ? 76 : h;
            return (
              <g key={x} className="begam-house">
                <rect x={x} y={216 - height} width={32} height={height} />
                <path d={`M${x - 3} ${216 - height} L${x + 16} ${200 - height} L${x + 35} ${216 - height} Z`} />
                {height > 40 && <path d={`M${x + 11} ${230 - height} H${x + 21} V${242 - height} H${x + 11} Z`} />}
              </g>
            );
          })}
          <path className="begam-wall" d="M26 250 V204 H40 V212 H54 V204 H68 V212 H82 V204 H96 V212 H110 V204 H124 V212 H140 V250 Z M220 250 V212 H236 V204 H250 V212 H264 V204 H278 V212 H292 V204 H306 V212 H320 V204 H334 V250 Z" />
          <path className="begam-arch" d="M140 250 V176 C140 136 220 136 220 176 V250 H208 V182 C208 154 152 154 152 182 V250 Z" />
          {step < 3
            ? <path className="begam-gate" d="M152 250 V182 C152 154 208 154 208 182 V250 Z M180 161 V250 M152 200 H208 M152 226 H208" />
            : <path className="begam-gate" d="M152 250 V182 C154 172 158 168 160 166 L166 178 V258 Z M208 250 V182 C206 172 202 168 200 166 L194 178 V258 Z" />}
          {step < 1 && <path className="begam-toll" d="M88 254 H134 M94 254 V274 M128 254 V274 M100 248 C100 236 118 236 118 248 Z" />}
          {step === 4 && (
            <g className="begam-friends">
              <circle cx={168} cy={226} r={7} /><circle cx={194} cy={226} r={7} />
              <path d="M168 234 V256 M168 256 L162 274 M168 256 L174 274 M194 234 V256 M194 256 L188 274 M194 256 L200 274 M168 242 L181 250 L194 242 M168 242 L158 252 M194 242 L204 252" />
            </g>
          )}
          <path className="begam-ground" d="M14 276 H346" />
        </svg>
        <div className="lotus-side">
          <p className="cipher-label begam-ask">{mr ? 'या शहरात काय नसेल? एकेक गोष्ट काढून टाका.' : 'What is missing from this city? Take things away one by one.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'काढून टाका' : 'Take away'}>
            {STEPS.map((s, i) => (
              <button key={s.name.en} type="button" className="lotus-key wheel-key" aria-pressed={i === step} onClick={() => setStep(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel begam-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="porch-verse" lang="hi">{now.verse}</p>
            <p className="begam-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'रविदासांच्या (रोहिदासांच्या) एका पदातल्या ओळी. हे पद गुरू ग्रंथ साहिबमध्ये आहे. काही ओळी इथे गाळल्या आहेत. अर्थ आमच्या शब्दांत.'
          : 'Lines from a song by Ravidās in the Guru Granth Sāhib. A few lines are left out here, and the sense is given in our own words.'}
      </figcaption>
    </figure>
  );
}
