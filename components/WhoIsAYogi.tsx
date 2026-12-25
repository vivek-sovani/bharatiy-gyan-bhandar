'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const CLAIMS: { id: string; claim: Text; title: Text; text: Text }[] = [
  { id: 'donkey', claim: { en: '“I go naked”', mr: '“मी नग्न राहतो”' }, title: { en: 'So does the donkey', mr: 'गाढवही राहते' }, text: { en: 'It walks about without a stitch, and without any shame. Is it a yogi?', mr: 'अंगावर चिंधी नाही, आणि लाजही नाही. मग गाढव योगी झाले का?' } },
  { id: 'deer', claim: { en: '“I live on leaves”', mr: '“मी पाने खाऊन राहतो”' }, title: { en: 'So does the deer', mr: 'हरीणही राहते' }, text: { en: 'Grass, leaves and water all its life, and a forest for a home. Is it an ascetic?', mr: 'जन्मभर गवत, पाने आणि पाणी, आणि घर म्हणजे अरण्य. मग हरीण तपस्वी झाले का?' } },
  { id: 'fish', claim: { en: '“I live by the Gaṅgā”', mr: '“मी गंगाकिनारी राहतो”' }, title: { en: 'The fish lives in it', mr: 'मासा तर गंगेतच राहतो' }, text: { en: 'Frogs and fish bathe there from birth to death. Do they earn heaven by it?', mr: 'मासे आणि बेडूक जन्मापासून मरेपर्यंत गंगास्नानच करतात. त्यांना त्याचे पुण्य लागते का?' } },
  { id: 'parrot', claim: { en: '“I recite scripture”', mr: '“मी शास्त्र म्हणतो”' }, title: { en: 'So does the parrot', mr: 'पोपटही म्हणतो' }, text: { en: 'It speaks beautifully, and everybody claps. Is it a scholar?', mr: 'किती छान बोलतो, सगळे टाळ्याही वाजवतात. मग पोपट पंडित झाला का?' } },
  { id: 'ash', claim: { en: '“I am smeared with ash”', mr: '“मी राख फासतो”' }, title: { en: 'So is the whole village', mr: 'सगळे गावच माखलेले असते' }, text: { en: 'Country people live in mud and ash from morning to night. If that set one free, the village would be empty by now!', mr: 'खेड्यातली माणसे सकाळपासून रात्रीपर्यंत मातीत आणि राखेतच असतात. त्याने मोक्ष मिळत असता, तर एव्हाना गाव रिकामे झाले असते!' } },
];

const ART: Record<string, React.ReactNode> = {
  donkey: <><path className="yogi-body" d="M118 118 C150 108 200 110 222 116 L246 78 L240 44 L252 70 L262 42 L264 76 C286 92 296 104 292 114 C284 122 270 114 262 112 L238 150 L236 212 H222 L218 164 C190 170 160 170 144 164 L138 212 H124 L120 160 C108 146 108 126 118 118 Z" /><path className="yogi-line" d="M118 124 C98 136 100 156 96 170 M90 166 L96 182 L104 168" /><circle className="yogi-eye" cx={266} cy={92} r={3} /></>,
  deer: <><path className="yogi-body" d="M116 122 C150 114 190 116 216 122 L234 86 C234 72 250 66 260 76 L282 90 C282 100 270 100 258 98 L236 146 L238 212 H228 L216 162 C190 166 164 166 142 160 L132 212 H122 L120 156 C108 146 108 130 116 122 Z" /><path className="yogi-line" d="M244 70 C236 54 238 40 228 26 M238 50 L252 34 M250 70 C256 56 268 46 268 28 M260 52 L276 46" /><circle className="yogi-eye" cx={258} cy={84} r={3} /><path className="yogi-grass" d="M270 212 V188 M280 212 L286 184 M290 212 V192 M300 212 L308 190" /></>,
  fish: <><path className="yogi-body" d="M92 132 C126 92 206 92 240 128 L276 102 C268 122 268 142 276 162 L240 138 C206 172 126 172 92 132 Z" /><path className="yogi-line" d="M136 108 C146 122 146 142 136 156 M168 122 C178 128 178 138 168 144 M196 120 C206 128 206 138 196 146" /><circle className="yogi-eye" cx={116} cy={126} r={4} /><path className="yogi-water" d="M40 72 Q60 60 80 72 T120 72 T160 72 T200 72 T240 72 T280 72 T320 72 M40 200 Q60 188 80 200 T120 200 T160 200 T200 200 T240 200 T280 200 T320 200" /></>,
  parrot: <><path className="yogi-body" d="M150 66 C172 44 206 54 208 84 C212 124 196 152 176 164 L152 214 L150 160 C132 134 132 88 150 66 Z" /><path className="yogi-beak" d="M150 72 C134 72 128 86 136 98 C140 92 146 90 150 90 Z" /><path className="yogi-line" d="M176 100 C196 118 188 142 170 156" /><circle className="yogi-eye" cx={162} cy={76} r={4} /><path className="yogi-line" d="M80 178 H280" /><path className="yogi-bubble" d="M42 34 H108 V74 H90 L112 88 L74 74 H42 Z" /><text className="yogi-word" x={75} y={62} textAnchor="middle">राम!</text></>,
  ash: <><circle className="yogi-body" cx={180} cy={66} r={24} /><path className="yogi-body" d="M150 100 H210 L226 160 H206 V214 H186 V170 H174 V214 H154 V160 H134 Z" /><path className="yogi-line" d="M152 54 C166 36 196 36 208 54 M232 214 L250 90 M242 90 H262 L256 112 H240" /><g className="yogi-dust">{[[166, 116], [190, 124], [178, 142], [200, 148], [160, 152], [172, 74], [190, 66], [196, 190], [164, 196]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={4} />)}</g></>,
};

export default function WhoIsAYogi() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = CLAIMS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg yogi-svg" viewBox="0 0 360 230" aria-hidden="true">
          <path className="begam-ground" d="M40 214 H320" />
          {ART[now.id]}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'कोणीतरी अभिमानाने सांगतो…' : 'Somebody says proudly…'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'दावा निवडा' : 'Choose a claim'}>
            {CLAIMS.map((c, i) => (
              <button key={c.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{c.claim[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel yogi-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="yogi-text">{now.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'कुलार्णव तंत्राच्या पहिल्या उल्लासातली थट्टा, आमच्या शब्दांत. विधी टाकून द्या असे हे तंत्र म्हणत नाही. ज्ञानाशिवाय विधी पुरेसे नाहीत, एवढेच.'
          : 'The mockery comes from the first chapter of the Kulārṇava Tantra, in our words. It does not say that such practices are wrong, only that without knowledge they are not enough.'}
      </figcaption>
    </figure>
  );
}
