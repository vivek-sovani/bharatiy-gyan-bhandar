'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STEPS: { id: string; gap: number; size: number; name: Text; title: Text; text: Text }[] = [
  { id: 'apart', gap: 88, size: 1, name: { en: 'Apart', mr: 'दूर' }, title: { en: 'Two loners', mr: 'दोघे एकटे' }, text: { en: 'Below, a flame that points upwards: Śiva. Above, water that seeks its way down: Śakti. Each is complete, and nothing happens.', mr: 'खालून वर झेपावणारी ज्वाळा, म्हणजे शिव. वरून खाली वाट शोधणारे पाणी, म्हणजे शक्ती. दोघे आपापल्या जागी पूर्ण आहेत, आणि काहीच घडत नाही.' } },
  { id: 'touch', gap: 64, size: 1, name: { en: 'Tips touch', mr: 'टोके भिडली' }, title: { en: 'A drum', mr: 'डमरू' }, text: { en: 'Now they touch in a single point, and you see Śiva’s ḍamaru. Tradition says that sound began with this drum, and with sound the world.', mr: 'आता दोघे एकाच बिंदूत भिडले, आणि दिसतो तो शिवाचा डमरू! नाद याच्यातूनच सुरू झाला, आणि नादातून जग, असे परंपरा सांगते.' } },
  { id: 'overlap', gap: 40, size: 1, name: { en: 'Into each other', mr: 'एकमेकांत' }, title: { en: 'A room in between', mr: 'मध्ये दोघांची जागा' }, text: { en: 'Where they overlap there is a diamond. It belongs to both and to neither alone. Here something new can begin.', mr: 'जिथे ते एकमेकांवर येतात तिथे एक चौकट तयार होते. ती दोघांची आहे, एकट्याची कोणाचीच नाही. इथे काहीतरी नवे सुरू होऊ शकते.' } },
  { id: 'star', gap: 0, size: 1, name: { en: 'The star', mr: 'तारा' }, title: { en: 'Six points and one heart', mr: 'सहा टोके, एक हृदय' }, text: { en: 'Neither has swallowed the other. Both lines can still be followed, and yet it is one figure. This is how the tradition pictures creation.', mr: 'दोघांपैकी कोणीच दुसऱ्यात नाहीसे झालेले नाही. दोघांच्या रेषा अजून वेगळ्या काढता येतात, तरी आकृती एकच आहे. सृष्टी म्हणजे हेच, असे ही परंपरा मानते.' } },
  { id: 'point', gap: 0, size: 0.12, name: { en: 'The point', mr: 'बिंदू' }, title: { en: 'And back again', mr: 'आणि परत' }, text: { en: 'Let the star shrink, and at last there is only a dot without parts. No up, no down, no two. From here it can all start over.', mr: 'तारा लहान लहान होत गेला की शेवटी फक्त बिंदू उरतो. त्यात वर नाही, खाली नाही, दोन नाहीत. इथून सगळे पुन्हा सुरू होऊ शकते.' } },
];

export default function WhenTwoMeet() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = STEPS[selected];
  const last = selected === STEPS.length - 1;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg yugma-svg" viewBox="-130 -160 260 320" aria-hidden="true">
          <path className="yugma-shiva" d="M0 -64 L55.4 32 H-55.4 Z" style={{ transform: `translateY(${now.gap}px) scale(${now.size})` }} />
          <path className="yugma-shakti" d="M0 64 L55.4 -32 H-55.4 Z" style={{ transform: `translateY(${-now.gap}px) scale(${now.size})` }} />
          {now.id === 'touch' && <circle className="yugma-spark" r={7} />}
          {last && <circle className="yugma-spark" r={9} />}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'पायरी निवडा' : 'Choose a step'}>
            {STEPS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel yugma-panel" aria-live="polite">
            <h3>{now.title[lang]}</h3>
            <p className="yugma-text">{now.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setSelected(last ? 0 : selected + 1)}>{last ? (mr ? 'पुन्हा सुरू करा' : 'Start over') : (mr ? 'आणखी जवळ' : 'Bring them closer')}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'त्रिकोणांचे अर्थ शाक्त परंपरेतले. ही पाच पावलांची मांडणी मात्र आमची.'
          : 'The meanings of the triangles come from the Śākta tradition. The sequence in five steps is our own.'}
      </figcaption>
    </figure>
  );
}
