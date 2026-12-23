'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const MACHINES: { id: string; name: Text; holds: Text; art: React.ReactNode; title: Text; text: Text }[] = [
  { id: 'forceps', name: { en: 'The surgeon', mr: 'शल्यवैद्य' }, holds: { en: 'It holds a splinter', mr: 'हे काटा धरते' }, title: { en: 'Forceps', mr: 'चिमटा' }, text: { en: 'Suśruta counts a hundred and one yantras. He means blunt instruments: forceps, tongs, tubes and hooks. The best of all yantras, he says, is the hand.', mr: 'सुश्रुत एकशे एक यंत्रे मोजतात. म्हणजे धार नसलेली साधने: चिमटे, सांडशी, नळ्या आणि आकडे. आणि सगळ्यांत उत्तम यंत्र म्हणजे हात, असेही ते सांगतात.' }, art: <path className="kal-line" d="M100 60 C150 78 196 96 260 128 M100 180 C150 162 196 144 260 112 M176 88 V152 M260 128 L272 120 L260 112 M92 52 A12 12 0 1 0 104 66 M92 188 A12 12 0 1 1 104 174" /> },
  { id: 'dial', name: { en: 'The astronomer', mr: 'ज्योतिषी' }, holds: { en: 'It holds the time', mr: 'हे वेळ धरते' }, title: { en: 'A sundial as tall as a house', mr: 'घराएवढे सूर्यघड्याळ' }, text: { en: 'In Jaipur Jai Singh built a Samrāṭ Yantra 27 metres high. “Jantar Mantar” is nothing but yantra in everyday speech.', mr: 'जयपूरला जयसिंहाने २७ मीटर उंच सम्राट यंत्र बांधले. ‘जंतरमंतर’मधले जंतर म्हणजे बोलीभाषेतले यंत्रच.' }, art: <><path className="kal-body" d="M120 196 H232 V60 Z" /><path className="kal-line" d="M150 196 V166 M176 196 V138 M204 196 V106 M70 150 C90 196 130 206 160 204 M282 150 C276 190 252 204 232 206" /><circle className="kal-sun" cx={96} cy={66} r={16} /></> },
  { id: 'bird', name: { en: 'King Bhoja', mr: 'राजा भोज' }, holds: { en: 'It holds water and air', mr: 'हे पाणी आणि हवा धरते' }, title: { en: 'A bird that sings', mr: 'गाणारा पक्षी' }, text: { en: 'In the eleventh century a book ascribed to Bhoja devotes a chapter to yantras: mechanical bees and birds, and fountains shaped like people and animals.', mr: 'अकराव्या शतकात भोजाच्या नावावर असलेल्या ग्रंथात यंत्रांवर एक प्रकरणच आहे. त्यात यांत्रिक भुंगे आणि पक्षी आहेत, आणि माणसांच्या व प्राण्यांच्या आकाराची कारंजी.' }, art: <><path className="kal-body" d="M110 126 C130 84 200 80 226 112 L262 100 L236 130 C224 164 150 172 128 148 L92 160 Z" /><path className="kal-line" d="M154 122 C170 104 196 108 202 124 C190 140 166 142 154 122 M170 164 V196 M196 162 V196 M150 196 H216" /><circle className="kal-dot" cx={222} cy={114} r={4} /><path className="kal-line" d="M272 84 C280 78 280 70 274 64 M286 92 C300 82 300 64 288 54" /></> },
  { id: 'war', name: { en: 'The fort', mr: 'किल्ला' }, holds: { en: 'It holds a stone, for the moment', mr: 'हे दगड धरते, तूर्तास' }, title: { en: 'A machine for throwing', mr: 'दगड फेकणारे यंत्र' }, text: { en: 'The Arthaśāstra lists war yantras that stand still and others that move. The same word served for the engine and for the trap.', mr: 'अर्थशास्त्रात एका जागी उभी असणारी आणि हलणारी, अशी दोन्ही युद्धयंत्रे आहेत. इंजिनालाही यंत्रच म्हणत, आणि सापळ्यालाही.' }, art: <><path className="kal-line" d="M100 196 H260 M130 196 L180 110 L230 196 M150 162 H210 M104 150 L262 66 M262 66 L280 92" /><circle className="kal-body" cx={284} cy={104} r={14} /><path className="kal-body" d="M84 146 L118 128 L128 148 L94 166 Z" /></> },
  { id: 'diagram', name: { en: 'The worshipper', mr: 'उपासक' }, holds: { en: 'It holds the mind', mr: 'हे मन धरते' }, title: { en: 'Lines on copper', mr: 'तांब्यावरच्या रेषा' }, text: { en: 'And this one? It has no wheel and no lever. It catches the wandering mind and holds it in the centre. The worshipper says: here the deity too is held.', mr: 'आणि हे? याला ना चाक आहे, ना दांडा. हे भटक्या मनाला पकडते आणि मध्यावर धरून ठेवते. उपासक म्हणतो: इथे देवताही धरून ठेवलेली असते.' }, art: <><path className="kal-body" d="M106 56 H164 V44 H196 V56 H254 V112 H266 V144 H254 V200 H196 V212 H164 V200 H106 V144 H94 V112 H106 Z" /><circle className="kal-line" cx={180} cy={128} r={58} /><path className="kal-line" d="M180 74 L227 155 H133 Z M180 182 L227 101 H133 Z" /><circle className="kal-dot" cx={180} cy={128} r={5} /></> },
];

export default function OneWordFiveMachines() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = MACHINES[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg kal-svg" viewBox="60 30 260 190" aria-hidden="true">{now.art}</svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? '“माझे यंत्र आणा!” कोण म्हणते आहे?' : '“Bring my yantra!” Who is speaking?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'कोण ते निवडा' : 'Choose who is speaking'}>
            {MACHINES.map((m, i) => (
              <button key={m.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{m.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel kal-panel" aria-live="polite">
            <p className="saints-when">{now.holds[lang]}</p>
            <h3>{now.title[lang]}</h3>
            <p className="kal-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'यम् म्हणजे धरणे, ताब्यात ठेवणे. यंत्र म्हणजे धरून ठेवणारे साधन. चित्रे कल्पनेने काढली आहेत.'
          : 'The root yam means to hold or restrain, so a yantra is something that holds. The drawings are free sketches.'}
      </figcaption>
    </figure>
  );
}
