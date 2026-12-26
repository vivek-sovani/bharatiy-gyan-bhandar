'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STEPS: { id: string; name: Text; act: Text; text: Text }[] = [
  { id: 'vasantasena', name: { en: 'Vasantasenā', mr: 'वसंतसेना' }, act: { en: 'Act 1', mr: 'अंक १' },
    text: { en: 'A rich and famous courtesan is running from the king’s loutish brother-in-law. She slips into the house of Cārudatta, a good man who has given away his fortune. She loves him already. As an excuse to return, she leaves her jewels with him.', mr: 'राजाचा उद्धट मेहुणा मागे लागला आहे. त्याच्यापासून पळणारी श्रीमंत गणिका चारुदत्ताच्या घरात शिरते. दान करता करता गरीब झालेला हा सज्जन तिला आधीपासूनच आवडतो. पुन्हा यायला निमित्त हवे, म्हणून ती आपले दागिने त्याच्याकडे ठेवून जाते.' } },
  { id: 'charudatta', name: { en: 'Cārudatta', mr: 'चारुदत्त' }, act: { en: 'Act 3', mr: 'अंक ३' },
    text: { en: 'His friend Maitreya guards the casket, and grumbles that he cannot sleep because of it. At night he does fall asleep, and talks in his dreams: “Here, take it, I am tired of it.” Somebody is listening.', mr: 'मित्र मैत्रेय पेटीवर पहारा देतो, आणि हिच्यामुळे झोप लागत नाही म्हणून कुरकुर करतो. रात्री मात्र त्याला डुलकी लागते, आणि तो झोपेत बडबडतो, ‘घे बाबा एकदाची ही पेटी!’ नेमके कोणीतरी ऐकत असते.' } },
  { id: 'sharvilaka', name: { en: 'Śarvilaka the burglar', mr: 'चोर शर्विलक' }, act: { en: 'Act 3', mr: 'अंक ३' },
    text: { en: 'A learned Brahmin has turned thief for love. He cuts a beautiful hole in the wall, measures it with his sacred thread, and politely takes the jewels from the sleeping man’s hand.', mr: 'शिकलेला ब्राह्मण, पण प्रेमासाठी चोर झालेला. तो भिंतीला सुबक भोक पाडतो, जानव्याने त्याचे माप घेतो, आणि झोपलेल्या मैत्रेयाच्या हातातून अदबीने दागिने घेतो.' } },
  { id: 'madanika', name: { en: 'Madanikā', mr: 'मदनिका' }, act: { en: 'Act 4', mr: 'अंक ४' },
    text: { en: 'He wants to buy freedom for Madanikā, the maid he loves. She recognises her mistress’s jewels and is horrified. “Give them back,” she says, “and pretend that Cārudatta sent you.” Vasantasenā has overheard it all. She takes the jewels, and sets Madanikā free.', mr: 'शर्विलकाला आपल्या प्रेयसीची, दासी मदनिकेची, पैसे देऊन दास्यातून सुटका करायची आहे. ती दागिने पाहते आणि हादरते; हे तर तिच्या मालकिणीचेच! ‘परत दे, आणि चारुदत्ताने पाठवले म्हणून सांग,’ असे ती सुचवते. वसंतसेनेने आडून सगळे ऐकलेले असते. ती दागिने घेते आणि मदनिकेला मुक्त करते.' } },
  { id: 'cart', name: { en: 'The clay cart', mr: 'मातीची गाडी' }, act: { en: 'Act 6', mr: 'अंक ६' },
    text: { en: 'Cārudatta’s little son is crying. The neighbour’s boy has a golden cart, and his is only clay. Vasantasenā fills the clay cart with her jewels: “There, now get yourself a golden one.” The play takes its name from this moment.', mr: 'चारुदत्ताचा छोटा मुलगा रडतो आहे. शेजारच्या मुलाची गाडी सोन्याची, आणि याची मातीची. वसंतसेना आपले दागिने त्या मातीच्या गाडीत भरते आणि म्हणते, ‘घे, यातून सोन्याची गाडी करून घे.’ नाटकाचे नाव याच प्रसंगावरून पडले.' } },
  { id: 'court', name: { en: 'The court', mr: 'न्यायालय' }, act: { en: 'Act 9', mr: 'अंक ९' },
    text: { en: 'The brother-in-law has strangled Vasantasenā and left her for dead, and now he accuses Cārudatta. Maitreya comes in, carrying the jewels to return them. They fall out of his clothes in front of the judge. The kind gift has become proof of murder.', mr: 'राजाच्या मेहुण्याने वसंतसेनेचा गळा दाबला आहे. ती मेली असे समजून तो चारुदत्तावरच खुनाचा आरोप करतो. तेवढ्यात दागिने परत द्यायला निघालेला मैत्रेय तिथे येतो, आणि ते न्यायाधीशांसमोरच खाली पडतात. मायेने दिलेली भेट खुनाचा पुरावा ठरते.' } },
  { id: 'end', name: { en: 'The execution ground', mr: 'वधस्थळ' }, act: { en: 'Act 10', mr: 'अंक १०' },
    text: { en: 'The sword is raised. Then a monk brings Vasantasenā, alive. The same day the bad king falls, and a herdsman whom Cārudatta once helped to escape takes the throne. Cārudatta forgives his enemy.', mr: 'तलवार उगारलेली आहे. इतक्यात एक भिक्षू वसंतसेनेला घेऊन येतो, जिवंत! त्याच दिवशी दुष्ट राजाची सत्ता जाते. चारुदत्ताने ज्याला एकदा पळून जायला मदत केली, तोच गवळी राजा होतो. आणि चारुदत्त आपल्या शत्रूलाही माफ करतो.' } },
];

const spot = (i: number): [number, number] => {
  const a = ((i * 360) / STEPS.length - 90) * (Math.PI / 180);
  return [Math.round(180 + 118 * Math.cos(a)), Math.round(168 + 118 * Math.sin(a))];
};

export default function JewelPath() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const step = STEPS[selected];
  const [cx, cy] = spot(selected);

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg jewel-map" viewBox="0 0 360 336" aria-hidden="true">
          {STEPS.slice(1).map((s, i) => {
            const [x1, y1] = spot(i);
            const [x2, y2] = spot(i + 1);
            return <path key={s.id} d={`M${x1} ${y1} A118 118 0 0 1 ${x2} ${y2}`} className={i < selected ? 'jewel-arc is-past' : 'jewel-arc'} />;
          })}
          {STEPS.map((s, i) => {
            const [x, y] = spot(i);
            return (
              <g key={s.id} className="wheel-season" onClick={() => setSelected(i)}>
                <circle cx={x} cy={y} r={27} className={i <= selected ? 'jewel-spot is-past' : 'jewel-spot'} />
                {i !== selected && <text x={x} y={y + 6} textAnchor="middle">{mr ? '१२३४५६७'[i] : i + 1}</text>}
              </g>
            );
          })}
          <g className="cloud-here jewel-here" style={{ transform: `translate(${cx}px, ${cy}px)` }}>
            <path d="M-15 -4 H15 V13 H-15 Z M-15 -4 C-15 -16 15 -16 15 -4 M-3 0 h6 v6 h-6 Z" />
          </g>
          <text x={180} y={160} textAnchor="middle" className="jewel-name">{step.name[lang]}</text>
          <text x={180} y={186} textAnchor="middle">{step.act[lang]}</text>
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'टप्पा निवडा' : 'Choose a step'}>
            {STEPS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {s.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel jewel-panel" aria-live="polite">
            <h3>{step.name[lang]} <span>{step.act[lang]}</span></h3>
            <p>{step.text[lang]}</p>
          </div>
          {selected < STEPS.length - 1 && (
            <button type="button" className="cipher-back" onClick={() => setSelected(selected + 1)}>
              {mr ? 'दागिने पुढे कुठे गेले?' : 'Where do the jewels go next?'}
            </button>
          )}
        </div>
      </div>
      <figcaption>
        {mr
          ? 'शूद्रकाच्या ‘मृच्छकटिका’तला दागिन्यांचा प्रवास, आमच्या शब्दांत थोडक्यात. नाटकाचे एकूण दहा अंक आहेत.'
          : 'The journey of the jewels in Śūdraka’s Mṛcchakaṭika, shortened in our own words. The whole play has ten acts.'}
      </figcaption>
    </figure>
  );
}
