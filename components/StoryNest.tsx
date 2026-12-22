'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

// Book I of the Pañcatantra: each story is told by someone inside the one around it.
const BOXES: { id: string; name: Text; voice: Text; going: Text; back?: Text }[] = [
  {
    id: 'princes', name: { en: 'The three princes', mr: 'तीन राजपुत्र' }, voice: { en: 'the book → you', mr: 'ग्रंथ → तुम्ही' },
    going: { en: 'A king has three sons who will not study. Old Viṣṇuśarman says, “Give me six months.” He gives them no lessons. He begins a story: a lion and a bull were once great friends…', mr: 'एका राजाची तीन मुले काही केल्या अभ्यास करत नाहीत. म्हातारे विष्णुशर्मा म्हणतात, ‘मला सहा महिने द्या.’ ते धडे देत नाहीत, गोष्टच सुरू करतात. एका सिंहाची आणि बैलाची मैत्री होती…' },
    back: { en: 'The princes have heard how friends are parted. They did not notice that they were studying politics. And you, who heard it all with them, have had the lesson too.', mr: 'मैत्री कशी तुटते, हे राजपुत्रांनी ऐकले. आपण राजनीती शिकतो आहोत, हे त्यांच्या लक्षातही आले नाही. आणि त्यांच्याबरोबर ऐकणाऱ्या तुम्हालाही तो धडा मिळालाच.' },
  },
  {
    id: 'lion', name: { en: 'The lion and the bull', mr: 'सिंह आणि बैल' }, voice: { en: 'Viṣṇuśarman → the princes', mr: 'विष्णुशर्मा → राजपुत्र' },
    going: { en: 'The jackal Damanaka has lost his place at the lion’s court, because the lion now listens only to the bull. He wants to break that friendship. “How can you?” asks his friend Karaṭaka. “They are stronger than you.” “Cleverness can do what strength cannot,” says Damanaka. “Listen to what a crow did…”', mr: 'सिंह आता फक्त बैलाचे ऐकतो. त्यामुळे दमनक नावाच्या कोल्ह्याला दरबारात कोणी विचारेनासे झाले. त्याला ही मैत्री तोडायची आहे. ‘ते दोघे तुझ्याहून बलवान आहेत. तुला कसे जमेल?’ असे त्याचा मित्र करटक विचारतो. दमनक म्हणतो, ‘जे बळाने होत नाही ते युक्तीने होते. एका कावळ्याने काय केले, ऐक…’' },
    back: { en: 'Damanaka has made his point, and sets to work. He whispers to the lion about the bull, and to the bull about the lion. In the end the lion kills his friend. The clever one wins, and the story leaves us uneasy.', mr: 'दमनकाचा मुद्दा पटला, आणि तो कामाला लागला. सिंहाच्या कानात बैलाविरुद्ध, बैलाच्या कानात सिंहाविरुद्ध. शेवटी सिंह आपल्याच मित्राला मारतो. धूर्त जिंकतो, पण ऐकणाऱ्याच्या मनात सल राहते.' },
  },
  {
    id: 'crow', name: { en: 'The crows and the snake', mr: 'कावळा आणि साप' }, voice: { en: 'Damanaka → Karaṭaka', mr: 'दमनक → करटक' },
    going: { en: 'A black snake in the hollow of a tree eats the crows’ chicks every year. The crow asks a wise jackal what to do. “Greedy creatures come to a bad end,” says the jackal. “Have you heard about the heron?”', mr: 'झाडाच्या ढोलीतला काळा साप दर वर्षी कावळ्यांची पिल्ले खातो. कावळा एका शहाण्या कोल्ह्याकडे सल्ला मागतो. कोल्हा म्हणतो, ‘हावरटाचा शेवट वाईटच होतो. बगळ्याची गोष्ट ऐकली आहेस का?’' },
    back: { en: 'Then the jackal gives his advice. The crow snatches a gold chain from the royal bathing place and drops it into the snake’s hole. The king’s men dig for the chain, and kill the snake.', mr: 'मग कोल्हा युक्ती सांगतो. कावळी राजवाड्यातल्या स्त्रियांची सोनसाखळी पळवते आणि सापाच्या बिळात टाकते. साखळी शोधायला राजाचे शिपाई बीळ खणतात, आणि सापाला मारतात.' },
  },
  {
    id: 'heron', name: { en: 'The heron and the crab', mr: 'बगळा आणि खेकडा' }, voice: { en: 'a jackal → the crow', mr: 'कोल्हा → कावळा' },
    going: { en: 'An old heron weeps that the lake is about to dry up. He offers to carry the fish to another one, and eats them on the way. Then he takes a crab. The crab sees the heap of fish bones below, understands, and grips the heron’s neck until he is dead.', mr: 'तळे आता आटणार, असे सांगून म्हातारा बगळा रडतो. दुसऱ्या तळ्यात सोडतो म्हणून एकेका माशाला नेतो, आणि वाटेत खातो. मग तो खेकड्याला उचलतो. खाली पडलेला काट्यांचा ढीग पाहून खेकड्याला सगळे कळते. तो बगळ्याची मान पकडतो, आणि तो मरेपर्यंत सोडत नाही.' },
  },
];

const STEPS = [0, 1, 2, 3, 2, 1, 0];

export default function StoryNest() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [step, setStep] = useState(0);
  const depth = STEPS[step];
  const returning = step > 3;
  const box = BOXES[depth];
  const last = step === STEPS.length - 1;
  const next = last
    ? (mr ? 'पुन्हा सुरुवातीपासून' : 'Start again')
    : step < 3 ? (mr ? 'आतली गोष्ट उघडा' : 'Open the story inside') : (mr ? 'बाहेरच्या गोष्टीत परत या' : 'Come back out');

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg story-nest" viewBox="0 0 360 330" aria-hidden="true">
          {BOXES.map((b, i) => {
            const open = i <= depth;
            const x = 4 + i * 18;
            const y = 4 + i * 66;
            return (
              <g key={b.id} className={`wheel-season nest-box${open ? ' is-open' : ''}${i === depth ? ' is-here' : ''}`} onClick={() => setStep(i)}>
                <rect x={x} y={y} width={360 - 2 * x} height={326 - y - i * 14} rx={8} />
                {open ? (
                  <>
                    <text x={x + 16} y={y + 28} className="nest-name">{b.name[lang]}</text>
                    <text x={x + 16} y={y + 50} className="nest-voice">{b.voice[lang]}</text>
                  </>
                ) : i === depth + 1 && (
                  <text x={180} y={y + 38} textAnchor="middle" className="nest-name">?</text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'गोष्ट निवडा' : 'Choose a story'}>
            {BOXES.map((b, i) => (
              <button key={b.id} type="button" className="lotus-key wheel-key" aria-pressed={i === depth} onClick={() => setStep(i)}>
                {b.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel nest-panel" aria-live="polite">
            <h3>{box.name[lang]} <span>{returning ? (mr ? 'परतीच्या वाटेवर' : 'on the way back') : box.voice[lang]}</span></h3>
            <p>{(returning && box.back ? box.back : box.going)[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setStep(last ? 0 : step + 1)}>{next}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पंचतंत्राच्या ‘मित्रभेद’ या पहिल्या तंत्रातल्या गोष्टी, आमच्या शब्दांत थोडक्यात. वेगवेगळ्या पाठांत तपशील थोडे बदलतात.'
          : 'Stories from Mitrabheda, the first book of the Pañcatantra, shortened in our own words. Details differ a little between versions.'}
      </figcaption>
    </figure>
  );
}
