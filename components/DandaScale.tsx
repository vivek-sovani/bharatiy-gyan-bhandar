'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };
type Row = { who: Text; amount: number | null; label: Text };
type Case = { id: string; name: Text; verse: Text; rows: Row[]; heavier: 'strong' | 'weak'; note: Text };

const KSHATRIYA = { en: 'Kṣatriya', mr: 'क्षत्रिय' };
const VAISHYA = { en: 'Vaiśya', mr: 'वैश्य' };
const SHUDRA = { en: 'Śūdra', mr: 'शूद्र' };
const BRAHMANA = { en: 'Brāhmaṇa', mr: 'ब्राह्मण' };

const paid = (who: Text, amount: number, en: string, mr: string): Row => ({ who, amount, label: { en, mr } });

const CASES: Case[] = [
  {
    id: 'king', heavier: 'strong',
    name: { en: 'The king does wrong', mr: 'राजाच चुकला' },
    verse: { en: 'Manu 8.336', mr: 'मनुस्मृती ८.३३६' },
    rows: [
      paid({ en: 'Ordinary person', mr: 'सामान्य माणूस' }, 1, '1 coin', '१ नाणे'),
      paid({ en: 'King', mr: 'राजा' }, 1000, '1,000 coins', '१,००० नाणी'),
    ],
    note: {
      en: 'Where an ordinary person pays one kārṣāpaṇa, the king pays a thousand.',
      mr: 'ज्या गुन्ह्याला सामान्य माणसाला एक कार्षापण दंड, त्याच गुन्ह्याला राजाला हजार.',
    },
  },
  {
    id: 'theft', heavier: 'strong',
    name: { en: 'Theft', mr: 'चोरी' },
    verse: { en: 'Manu 8.337–338', mr: 'मनुस्मृती ८.३३७–३३८' },
    rows: [
      paid(SHUDRA, 8, '8 times', '८ पट'),
      paid(VAISHYA, 16, '16 times', '१६ पट'),
      paid(KSHATRIYA, 32, '32 times', '३२ पट'),
      paid(BRAHMANA, 64, '64 times or more', '६४ पट किंवा जास्त'),
    ],
    note: {
      en: 'The guilt doubles with each step up in rank. Those who know better are blamed more.',
      mr: 'वर्ण एक पायरी वर गेला, की दोष दुप्पट. ज्याला जास्त कळते, त्याची चूकही मोठी.',
    },
  },
  {
    id: 'insult-up', heavier: 'weak',
    name: { en: 'Insulting a Brāhmaṇa', mr: 'ब्राह्मणाचा अपमान' },
    verse: { en: 'Manu 8.267', mr: 'मनुस्मृती ८.२६७' },
    rows: [
      paid(KSHATRIYA, 100, '100 paṇas', '१०० पण'),
      paid(VAISHYA, 200, '150 or 200 paṇas', '१५० किंवा २०० पण'),
      { who: SHUDRA, amount: null, label: { en: 'Bodily punishment', mr: 'शारीरिक शिक्षा' } },
    ],
    note: {
      en: 'Now the scale turns over. The lower the speaker’s rank, the harsher the penalty.',
      mr: 'इथे हिशेब उलटा होतो. बोलणारा जितका खालच्या वर्णाचा, तितकी शिक्षा कठोर.',
    },
  },
  {
    id: 'insult-down', heavier: 'weak',
    name: { en: 'Insult by a Brāhmaṇa', mr: 'ब्राह्मणाने केलेला अपमान' },
    verse: { en: 'Manu 8.268', mr: 'मनुस्मृती ८.२६८' },
    rows: [
      paid({ en: 'To a Kṣatriya', mr: 'क्षत्रियाचा' }, 50, '50 paṇas', '५० पण'),
      paid({ en: 'To a Vaiśya', mr: 'वैश्याचा' }, 25, '25 paṇas', '२५ पण'),
      paid({ en: 'To a Śūdra', mr: 'शूद्राचा' }, 12, '12 paṇas', '१२ पण'),
    ],
    note: {
      en: 'The same offence in the other direction costs far less, and least of all when the victim is a Śūdra.',
      mr: 'तोच गुन्हा उलट दिशेने झाला, तर दंड बराच कमी. आणि अपमान शूद्राचा असेल, तर सर्वांत कमी.',
    },
  },
];

const VERDICT = {
  strong: { en: 'Heavier on the powerful', mr: 'बलवानाला जास्त शिक्षा' },
  weak: { en: 'Heavier on the weak', mr: 'दुर्बलाला जास्त शिक्षा' },
};

export default function DandaScale() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = CASES[selected];
  const max = Math.max(...item.rows.map((r) => r.amount ?? 0));

  return (
    <figure className="wheel danda">
      <div className="lotus-keys" role="group" aria-label={mr ? 'एक गुन्हा निवडा' : 'Choose a case'}>
        {CASES.map((c, i) => (
          <button key={c.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {c.name[lang]}
          </button>
        ))}
      </div>
      <div className="danda-panel" data-heavier={item.heavier} aria-live="polite">
        <p className="danda-verdict">{VERDICT[item.heavier][lang]} <span>{item.verse[lang]}</span></p>
        <dl>
          {item.rows.map((r) => (
            <div key={r.who.en}>
              <dt>{r.who[lang]}</dt>
              <dd>
                <i className={r.amount === null ? 'is-body' : undefined} style={{ width: `${r.amount === null ? 100 : (r.amount / max) * 100}%` }} />
                <strong>{r.label[lang]}</strong>
              </dd>
            </div>
          ))}
        </dl>
        <p>{item.note[lang]}</p>
      </div>
      <figcaption>
        {mr
          ? 'पट्टीची लांबी दंडाच्या प्रमाणात आहे; प्रत्येक उदाहरणाचे माप वेगळे. तिरक्या रेघांची पट्टी म्हणजे पैशांचा दंड नव्हे, तर शारीरिक शिक्षा. ग्रंथात लिहिलेले हे नियम आहेत; प्रत्यक्ष खटल्यांच्या नोंदी नव्हेत.'
          : 'Bar length follows the size of the penalty, with a separate scale for each case. A striped bar is bodily punishment, not a fine. These are rules written in the text, not records of real trials.'}
      </figcaption>
    </figure>
  );
}
