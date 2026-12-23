'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const SUTRAS: { no: string; deva: string; sense: Text; text: Text }[] = [
  { no: '1.1', deva: 'चैतन्यमात्मा', sense: { en: 'Awareness is the self', mr: 'जाणीव हाच आत्मा' }, text: { en: 'You are not somebody who has awareness, like a pocket watch. You are that awareness. The other seventy-six sūtras unfold these two words.', mr: 'खिशात घड्याळ असावे तशी जाणीव तुमच्या ‘जवळ’ नसते. तुम्हीच ती जाणीव आहात. बाकीची शहात्तर सूत्रे याच दोन शब्दांचा उलगडा करतात.' } },
  { no: '1.2', deva: 'ज्ञानं बन्धः', sense: { en: 'Knowing is the bond', mr: 'जाणणे हेच बंधन' }, text: { en: 'A strange thing to say in a book of wisdom! What is meant is small knowledge: “I am only this, I am not that.” The more labels, the tighter the knot.', mr: 'ज्ञानाच्या पुस्तकात हे काय भलतेच! इथे म्हणायचे आहे ते तोकडे ज्ञान: “मी एवढाच, तो मी नव्हे.” जितकी लेबले जास्त, तितकी गाठ घट्ट.' } },
  { no: '1.5', deva: 'उद्यमो भैरवः', sense: { en: 'The leap is Bhairava', mr: 'उसळी म्हणजेच भैरव' }, text: { en: 'Not slow effort, but the sudden upsurge when something becomes clear all at once. You know it from the moment when a puzzle solves itself.', mr: 'हे हळूहळू केलेले कष्ट नव्हेत. एखादी गोष्ट एकदम उमगते, त्या क्षणीची ही उसळी. कोडे अचानक सुटते, तेव्हा तुम्ही ती अनुभवलेली आहे.' } },
  { no: '1.12', deva: 'विस्मयो योगभूमिकाः', sense: { en: 'Wonder is the ground of yoga', mr: 'आश्चर्य हीच योगाची भूमी' }, text: { en: 'How do you know that you are getting anywhere? Not by visions or powers. You keep on being surprised that anything exists at all.', mr: 'आपली प्रगती होते आहे, हे कसे ओळखायचे? दिव्य दर्शनांवरून नाही, सिद्धींवरूनही नाही. हे सगळे ‘आहे’ तरी कसे, याचेच पुन्हा पुन्हा नवल वाटत राहते.' } },
  { no: '3.9', deva: 'नर्तक आत्मा', sense: { en: 'The self is a dancer', mr: 'आत्मा हा नर्तक' }, text: { en: 'It plays many parts: child, parent, winner, loser. A good dancer enters fully into the part and never forgets who is dancing.', mr: 'तो अनेक भूमिका करतो: मूल, आई, बाप, जिंकणारा, हरणारा. चांगला नर्तक भूमिकेत पूर्ण रंगतो, आणि नाचणारा कोण आहे हे कधीच विसरत नाही.' } },
  { no: '3.11', deva: 'प्रेक्षकाणीन्द्रियाणि', sense: { en: 'The senses are the audience', mr: 'इंद्रिये म्हणजे प्रेक्षक' }, text: { en: 'The dancer is the self, the stage is within, and eyes and ears are sitting in the hall. They need not be driven out. Let them watch!', mr: 'नर्तक आत्मा, रंगमंच आत, आणि डोळे-कान प्रेक्षागृहात बसलेले. त्यांना हाकलून द्यायचे कारण नाही. पाहू द्या की त्यांना खेळ!' } },
  { no: '3.27', deva: 'कथा जपः', sense: { en: 'His talk is prayer', mr: 'त्याचे बोलणे हाच जप' }, text: { en: 'Whoever lives in this knowledge needs no beads. Whatever such a person says in ordinary talk is already a mantra.', mr: 'जो या जाणिवेत जगतो, त्याला माळ लागत नाही. तो सहज गप्पा मारतो, तोही मंत्रच असतो.' } },
];

export default function SutraOnTheRock() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const sutra = SUTRAS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg shila-svg" viewBox="0 0 360 290" aria-hidden="true">
          <path className="shila-hill" d="M0 150 L62 60 L96 96 L156 14 L214 88 L252 52 L360 158 V250 H0 Z" />
          <path className="shila-snow" d="M156 14 L132 47 L146 56 L156 44 L168 58 L180 45 Z M62 60 L48 80 L60 84 L74 74 Z M252 52 L238 65 L252 74 L266 65 Z" />
          <path className="shila-stream" d="M330 158 C300 184 336 200 316 224 C304 242 322 250 310 268" />
          <path className="shila-rock" d="M34 250 L24 190 L52 134 L116 112 L214 108 L278 128 L304 184 L296 250 Z" />
          <path className="shila-side" d="M278 128 L262 196 L272 250 M52 134 L62 180 L46 250" />
          <text className="shila-sutra" x={164} y={190} textAnchor="middle">{sutra.deva}</text>
          <path className="shila-rule" d="M92 206 H236" />
          <text className="shila-no" x={164} y={228} textAnchor="middle">{mr ? sutra.no.replace(/\d/g, (d) => '०१२३४५६७८९'[+d]) : sutra.no}</text>
          <path className="begam-ground" d="M10 252 H350" />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'सूत्र निवडा' : 'Choose a sūtra'}>
            {SUTRAS.map((s, i) => (
              <button key={s.no} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{mr ? s.no.replace(/\d/g, (d) => '०१२३४५६७८९'[+d]) : s.no}</button>
            ))}
          </div>
          <div className="wheel-panel shila-panel" aria-live="polite">
            <h3>{sutra.sense[lang]}</h3>
            <p className="shila-text">{sutra.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setSelected((selected + 1) % SUTRAS.length)}>{mr ? 'दुसरे सूत्र' : 'Another sūtra'}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'सूत्रांचे क्रमांक क्षेमराजांच्या विमर्शिनीप्रमाणे. अर्थ सोप्या शब्दांत दिले आहेत.'
          : 'The numbers follow Kṣemarāja’s Vimarśinī. The meanings are given in simple words.'}
      </figcaption>
    </figure>
  );
}
