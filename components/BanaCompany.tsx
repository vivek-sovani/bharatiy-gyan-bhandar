'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const ink = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const GROUPS: { id: string; name: Text; icon: ReactNode; text: Text; people: { name: Text; job: Text }[] }[] = [
  {
    id: 'words', name: { en: 'Words', mr: 'शब्द' }, icon: <path d="M-12 12 L-7 0 L8 -14 L14 -8 L0 7 Z M-12 12 L-4 4" {...ink} />,
    text: { en: 'His dearest friend was not a Sanskrit scholar but Īśāna, who made songs in the language of the people.', mr: 'त्याचा सर्वांत जिवलग मित्र संस्कृत पंडित नव्हता. तो होता ईशान, लोकभाषेत गाणी रचणारा.' },
    people: [
      { name: { en: 'Īśāna', mr: 'ईशान' }, job: { en: 'poet in the people’s language', mr: 'लोकभाषेतला कवी' } },
      { name: { en: 'Vāyuvikāra', mr: 'वायुविकार' }, job: { en: 'Prakrit poet', mr: 'प्राकृत कवी' } },
      { name: { en: 'Veṇībhārata', mr: 'वेणीभारत' }, job: { en: 'poet of descriptions', mr: 'वर्णनांचा कवी' } },
      { name: { en: 'Sudṛṣṭi', mr: 'सुदृष्टी' }, job: { en: 'reader of books aloud', mr: 'पोथी वाचून दाखवणारा' } },
      { name: { en: 'Govindaka', mr: 'गोविंदक' }, job: { en: 'scribe', mr: 'लेखनिक' } },
      { name: { en: 'Jayasena', mr: 'जयसेन' }, job: { en: 'storyteller', mr: 'गोष्टी सांगणारा' } },
    ],
  },
  {
    id: 'music', name: { en: 'Music and stage', mr: 'संगीत व रंगमंच' }, icon: <path d="M-13 -8 V8 M13 -8 V8 M-13 -8 C-4 -14 4 -14 13 -8 M-13 8 C-4 14 4 14 13 8 M-7 -11 L-3 12 M7 -11 L3 12" {...ink} />,
    text: { en: 'They could put on a show wherever they stopped. Two of the singers and two of the flute players were pairs of friends.', mr: 'जिथे मुक्काम पडेल तिथे मैफल रंगवायची तयारी. गायकांची एक जोडी होती, आणि बासरीवाल्यांचीही.' },
    people: [
      { name: { en: 'Jīmūta', mr: 'जीमूत' }, job: { en: 'drummer', mr: 'मृदंग वाजवणारा' } },
      { name: { en: 'Somila and Grahāditya', mr: 'सोमिल आणि ग्रहादित्य' }, job: { en: 'singers', mr: 'गायक' } },
      { name: { en: 'Madhukara and Pārāvata', mr: 'मधुकर आणि पारावत' }, job: { en: 'flute players', mr: 'बासरी वाजवणारे' } },
      { name: { en: 'Darduraka', mr: 'दर्दुरक' }, job: { en: 'music teacher', mr: 'संगीत शिक्षक' } },
      { name: { en: 'Hariṇikā', mr: 'हरिणिका' }, job: { en: 'dancer', mr: 'नर्तकी' } },
      { name: { en: 'Tāṇḍavika', mr: 'तांडविक' }, job: { en: 'young dancer', mr: 'तरुण नर्तक' } },
      { name: { en: 'Śikhaṇḍaka', mr: 'शिखंडक' }, job: { en: 'actor', mr: 'नट' } },
    ],
  },
  {
    id: 'craft', name: { en: 'Crafts', mr: 'कारागिरी' }, icon: <path d="M-2 14 V-1 M-10 -12 H8 V-1 H-10 Z M8 -10 L14 -6 L8 -3" {...ink} />,
    text: { en: 'People who worked with their hands. The goldsmith’s name itself means gold.', mr: 'हाताने काम करणारी माणसे. सोनाराचे नावच ‘चामीकर’, म्हणजे सोने.' },
    people: [
      { name: { en: 'Cāmīkara', mr: 'चामीकर' }, job: { en: 'goldsmith', mr: 'सोनार' } },
      { name: { en: 'Vīravarman', mr: 'वीरवर्मा' }, job: { en: 'painter', mr: 'चित्रकार' } },
      { name: { en: 'Kumāradatta', mr: 'कुमारदत्त' }, job: { en: 'maker of clay figures', mr: 'मातीच्या मूर्ती घडवणारा' } },
    ],
  },
  {
    id: 'healing', name: { en: 'Healing', mr: 'उपचार' }, icon: <path d="M0 14 V-14 M-6 12 C8 8 8 3 0 1 C-9 -2 -9 -7 0 -9 C7 -11 8 -14 3 -15" {...ink} />,
    text: { en: 'On the road it helped to know somebody who could treat a fever, and somebody who could treat a snakebite.', mr: 'प्रवासात तापावर औषध देणारा हवा, आणि साप चावला तर त्यावर उपाय करणाराही.' },
    people: [
      { name: { en: 'Mandāraka', mr: 'मंदारक' }, job: { en: 'a physician’s son', mr: 'वैद्याचा मुलगा' } },
      { name: { en: 'Mayūraka', mr: 'मयूरक' }, job: { en: 'snake doctor', mr: 'सर्पविष उतरवणारा' } },
      { name: { en: 'Keralikā', mr: 'केरलिका' }, job: { en: 'masseuse', mr: 'अंगमर्दन करणारी' } },
      { name: { en: 'Vihaṅgama', mr: 'विहंगम' }, job: { en: 'alchemist', mr: 'किमयागार' } },
    ],
  },
  {
    id: 'faith', name: { en: 'Faiths', mr: 'पंथ' }, icon: <><circle r={12} {...ink} strokeDasharray="1 6" strokeWidth={5} /><path d="M0 12 V17" {...ink} /></>,
    text: { en: 'A Jain monk, a Śaiva and wandering mendicants, all in one party with a Brahmin poet.', mr: 'जैन मुनी, शैव आणि फिरते भिक्षू, सगळे एका ब्राह्मण कवीच्या टोळीत.' },
    people: [
      { name: { en: 'Vīradeva', mr: 'वीरदेव' }, job: { en: 'Jain monk', mr: 'जैन मुनी' } },
      { name: { en: 'Vakraghoṇa', mr: 'वक्रघोण' }, job: { en: 'Śaiva devotee', mr: 'शैव भक्त' } },
      { name: { en: 'Sumati', mr: 'सुमती' }, job: { en: 'mendicant', mr: 'भिक्षू' } },
      { name: { en: 'Tāmracūḍa', mr: 'ताम्रचूड' }, job: { en: 'wandering ascetic', mr: 'भटका संन्यासी' } },
      { name: { en: 'Cakravākikā', mr: 'चक्रवाकिका' }, job: { en: 'widow in ascetic dress', mr: 'संन्यासिनीच्या वेषातली विधवा' } },
    ],
  },
  {
    id: 'marvels', name: { en: 'Dice and magic', mr: 'फासे व जादू' }, icon: <><path d="M-12 -12 H12 V12 H-12 Z" {...ink} /><circle cx={-5} cy={-5} r={2.2} fill="currentColor" /><circle r={2.2} fill="currentColor" /><circle cx={5} cy={5} r={2.2} fill="currentColor" /></>,
    text: { en: 'Here are the ones that respectable people frowned at. Bāṇa admits that he became a laughing-stock among serious men.', mr: 'आणि हे, ज्यांच्याकडे पाहून सभ्य लोक नाक मुरडत. मोठ्या माणसांत माझे हसे झाले, असे बाण स्वतःच कबूल करतो.' },
    people: [
      { name: { en: 'Ākhaṇḍala', mr: 'आखंडल' }, job: { en: 'dice player', mr: 'फासे खेळणारा' } },
      { name: { en: 'Bhīmaka', mr: 'भीमक' }, job: { en: 'gambler', mr: 'जुगारी' } },
      { name: { en: 'Cakorākṣa', mr: 'चकोराक्ष' }, job: { en: 'conjurer', mr: 'जादूगार' } },
      { name: { en: 'Karāla', mr: 'कराल' }, job: { en: 'worker of spells', mr: 'मांत्रिक' } },
      { name: { en: 'Lohitākṣa', mr: 'लोहिताक्ष' }, job: { en: 'hunter of underground treasure', mr: 'भूमिगत खजिना शोधणारा' } },
    ],
  },
];

const polar = (deg: number, r: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [Math.round((180 + r * Math.cos(a)) * 10) / 10, Math.round((180 + r * Math.sin(a)) * 10) / 10];
};

export default function BanaCompany() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const group = GROUPS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg company-map" viewBox="0 0 360 360" aria-hidden="true">
          {GROUPS.map((g, i) => {
            const mid = i * 60;
            const [ix, iy] = polar(mid, 98);
            const [lx, ly] = polar(mid, 42);
            return (
              <g key={g.id} className={`wheel-season company-group${i === selected ? ' is-on' : ''}`} onClick={() => setSelected(i)}>
                <line x1={lx} y1={ly} x2={ix} y2={iy} />
                <circle cx={ix} cy={iy} r={31} className="company-disc" />
                <g transform={`translate(${ix} ${iy})`}>{g.icon}</g>
                {g.people.map((p, k) => {
                  const [x, y] = polar(mid + (k - (g.people.length - 1) / 2) * 8, 156);
                  return <g key={p.name.en} className="company-person"><circle cx={x} cy={y - 5} r={4} /><path d={`M${x - 6} ${y + 9} C${x - 6} ${y - 1} ${x + 6} ${y - 1} ${x + 6} ${y + 9} Z`} /></g>;
                })}
              </g>
            );
          })}
          <circle cx={180} cy={180} r={42} className="company-centre" />
          <text x={180} y={186} textAnchor="middle">{mr ? 'बाणभट्ट' : 'Bāṇa'}</text>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'मित्रांचा गट निवडा' : 'Choose a group of friends'}>
            {GROUPS.map((g, i) => (
              <button key={g.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {g.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel company-panel" aria-live="polite">
            <h3>{group.name[lang]}</h3>
            <p>{group.text[lang]}</p>
            <ul>
              {group.people.map((p) => <li key={p.name.en}><b>{p.name[lang]}</b> {p.job[lang]}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? '‘हर्षचरिता’च्या पहिल्या प्रकरणात बाणाने दिलेल्या मित्रांच्या लांबलचक यादीतली काही नावे. गट आम्ही पाडले आहेत.'
          : 'Some names from the long list of friends that Bāṇa gives in the first chapter of his Harṣacarita. The grouping is ours.'}
      </figcaption>
    </figure>
  );
}
