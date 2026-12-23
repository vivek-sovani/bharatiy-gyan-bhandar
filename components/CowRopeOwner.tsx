'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const WAYS: { id: string; name: Text; deva: string; title: Text; text: Text; when: Text }[] = [
  { id: 'knot', name: { en: 'The knot', mr: 'गाठ' }, deva: 'पति · पशु · पाश', title: { en: 'Owner, animal, rope', mr: 'मालक, जनावर, दोरी' }, when: { en: 'What all Śaivas share', mr: 'सगळ्या शैवांचे मूळ चित्र' }, text: { en: 'The soul is paśu, an animal on a rope. The rope is pāśa: ignorance, karma and the pull of the world. The owner is pati, Śiva. But who unties the knot? Here the schools part ways.', mr: 'जीव म्हणजे पशू, दावणीला बांधलेला. दावे म्हणजे पाश: अज्ञान, कर्म आणि संसाराची ओढ. आणि मालक म्हणजे पती, शिव. पण ही गाठ सोडवणार कोण? इथे प्रत्येक संप्रदायाचे उत्तर वेगळे.' } },
  { id: 'pashupata', name: { en: 'Pāśupata', mr: 'पाशुपत' }, deva: 'पाशुपत', title: { en: 'Let them laugh at you', mr: 'लोकांना हसू द्या' }, when: { en: 'From about the 2nd century, Gujarat', mr: 'सु. दुसऱ्या शतकापासून, गुजरात' }, text: { en: 'Bathe in ash. In the temple laugh, dance and bellow like a bull. Later go among strangers, hide who you are, limp and pretend to snore. When they insult you, says the text, they carry off your sins and leave you their merit.', mr: 'भस्माने अंघोळ करा. मंदिरात हसा, नाचा, बैलासारखे हंबरा. पुढे अनोळखी लोकांत जा, ओळख लपवा, लंगडत चाला, झोपेचे सोंग घेऊन घोरा. लोक अपमान करतील, तेव्हा तुमचे पाप ते घेऊन जातात आणि त्यांचे पुण्य तुम्हाला देतात, असे ग्रंथ सांगतो!' } },
  { id: 'siddhanta', name: { en: 'Siddhānta', mr: 'सिद्धांत' }, deva: 'शैवसिद्धान्त', title: { en: 'The owner cuts the rope', mr: 'मालकच दोरी कापतो' }, when: { en: 'Once all over India, today in the Tamil country', mr: 'पूर्वी भारतभर, आज तमिळ प्रदेशात' }, text: { en: 'The bond is a real thing, like a cataract over the eye. Knowing about a cataract does not cure it. It needs a doctor. In initiation Śiva works through the teacher and cuts the rope. The soul becomes like Śiva, and yet the two remain two.', mr: 'पाश ही खरीखुरी वस्तू आहे, डोळ्यावरच्या मोतीबिंदूसारखी. मोतीबिंदू आहे हे कळून तो जात नाही, त्याला वैद्यच लागतो. दीक्षेत गुरूच्या हातून शिवच दोरी कापतो. मग जीव शिवासारखा होतो, पण दोघे दोनच राहतात.' } },
  { id: 'trika', name: { en: 'Trika', mr: 'त्रिक' }, deva: 'त्रिक · प्रत्यभिज्ञा', title: { en: 'You were the owner all along', mr: 'मालक तर तूच होतास' }, when: { en: 'Kashmir, 9th–11th century', mr: 'काश्मीर, ९वे–११वे शतक' }, text: { en: 'A girl loves a man of whom she has only heard. He is standing in front of her and she does not know it, until somebody says, “That is he.” Nothing has changed, and everything has. Śiva tied the rope himself, in play. You only have to recognise yourself.', mr: 'एका मुलीचे ज्याच्यावर प्रेम आहे, त्याच्याबद्दल तिने फक्त ऐकले आहे. तो समोर उभा असतो आणि तिला कळतच नाही. मग कोणीतरी म्हणते, “हाच तो!” काहीच बदललेले नसते, आणि सगळेच बदलते. दोरी शिवानेच खेळ म्हणून बांधली. तू फक्त स्वतःला ओळख.' } },
  { id: 'virashaiva', name: { en: 'Vīraśaiva', mr: 'वीरशैव' }, deva: 'वीरशैव · लिङ्गायत', title: { en: 'Carry him with you', mr: 'त्याला सोबतच ठेवा' }, when: { en: 'Karnataka, 12th century onward', mr: 'कर्नाटक, १२व्या शतकापासून' }, text: { en: 'Each person, woman or man, wears a small liṅga on the body and worships it in the palm of the hand. No temple is needed for this. “What stands will fall,” sang Basavaṇṇa, “what moves will stay.”', mr: 'प्रत्येक जण, स्त्री असो वा पुरुष, एक छोटे लिंग अंगावर धारण करतो आणि तळहातावर ठेवून त्याची पूजा करतो. त्यासाठी मंदिर लागत नाही. “जे स्थावर ते पडेल, जे जंगम ते राहील,” असे बसवण्णांनी म्हटले आहे.' } },
];

function Cow({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`} className="pashu-cow">
      <path d="M26 138 C42 128 92 130 112 136 L126 118 L122 106 L132 112 L146 110 L156 104 L154 116 L166 138 L160 148 L144 146 L130 164 C130 178 124 188 120 192 V234 H108 V196 H56 V234 H44 V192 C30 184 22 158 26 138 Z" />
      <path className="pashu-line" d="M26 142 C12 154 14 178 18 194 M44 234 V206 M108 234 V206 M66 134 C62 118 78 112 86 122 C90 127 92 131 92 134" />
      <circle className="pashu-eye" cx={145} cy={124} r={2.6} />
    </g>
  );
}

function Shiva({ x, ghost }: { x: number; ghost?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`} className={ghost ? 'pashu-shiva is-ghost' : 'pashu-shiva'}>
      <path d="M22 112 V84 C22 56 66 56 66 84 V206 H22 Z M4 206 H98 L86 222 H16 Z M18 222 H72 L80 236 H10 Z" />
      <path className="pashu-marks" d="M28 104 H60 M28 112 H60 M28 120 H60" />
    </g>
  );
}

export default function CowRopeOwner() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const way = WAYS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg pashu-svg" viewBox="0 0 360 270" aria-hidden="true">
          {way.id !== 'trika' && way.id !== 'virashaiva' && <Shiva x={250} />}
          {way.id === 'trika' && <><path className="murti-glow" d="M52 238 V130 C52 30 308 30 308 130 V238 Z" /><Shiva x={136} ghost /></>}
          <Cow x={way.id === 'trika' ? 92 : way.id === 'siddhanta' ? 74 : way.id === 'virashaiva' ? 98 : 20} />
          {way.id === 'knot' && <path className="pashu-rope" d="M150 146 C170 206 216 214 236 176 C246 156 226 146 220 162 C214 180 244 182 272 168" />}
          {way.id === 'pashupata' && (
            <g>
              <path className="pashu-rope" d="M150 146 C170 206 216 214 272 168" />
              <path className="pashu-ash" d="M50 150 H94 M50 158 H94 M50 166 H94" />
              {[[196, 40], [232, 66], [178, 84]].map(([x, y]) => <path key={x} className="pashu-laugh" d={`M${x} ${y} C${x + 2} ${y + 18} ${x + 26} ${y + 18} ${x + 28} ${y} Z M${x + 4} ${y - 12} L${x + 10} ${y - 8} M${x + 24} ${y - 12} L${x + 18} ${y - 8}`} />)}
            </g>
          )}
          {way.id === 'siddhanta' && (
            <g>
              <path className="pashu-rope" d="M204 146 C206 164 212 172 220 178 M240 180 C252 180 262 174 272 168" />
              <path className="pashu-blade" d="M222 210 L238 146 L244 148 L234 212 Z M216 208 L240 216" />
            </g>
          )}
          {way.id === 'virashaiva' && (
            <g>
              <path className="pashu-rope is-thin" d="M226 118 C214 140 214 152 226 162" />
              <path className="pashu-small" d="M219 162 V156 C219 148 233 148 233 156 V170 H219 Z M212 170 H240 L236 177 H216 Z" />
            </g>
          )}
          <path className="begam-ground" d="M14 238 H346" />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'संप्रदाय निवडा' : 'Choose a school'}>
            {WAYS.map((w, i) => (
              <button key={w.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{w.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel pashu-panel" aria-live="polite">
            <p className="murti-term deva-only" lang="sa">{way.deva}</p>
            <h3>{way.title[lang]}</h3>
            <p className="saints-when">{way.when[lang]}</p>
            <p className="pashu-text">{way.text[lang]}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
