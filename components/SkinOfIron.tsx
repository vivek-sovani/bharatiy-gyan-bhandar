'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The furnace', 'Lumps of iron', 'Small furnaces, charcoal, bellows. The iron never becomes liquid. It comes out as a spongy lump full of slag.'],
    mr: ['१. भट्टी', 'लोखंडाचे गोळे', 'छोटी भट्टी, कोळसा, भाता. लोखंड पूर्ण वितळत नाही. मळी भरलेला, स्पंजासारखा गोळा बाहेर येतो.'] },
  { en: ['2. The hammer', 'Lump joined to lump', 'Heated, laid on, hammered together. Again and again, until it weighs about six tonnes.'],
    mr: ['२. हातोडा', 'गोळ्याला गोळा जोडत', 'तापवायचा, लावायचा, ठोकून एकजीव करायचा. पुन्हा पुन्हा. वजन सुमारे सहा टन होईपर्यंत.'] },
  { en: ['3. The words', '“Candra” is his name', 'Six lines in Sanskrit praise a king who put up this standard for Viṣṇu. Most probably Candragupta II.'],
    mr: ['३. अक्षरे', 'राजाचे नाव ‘चंद्र’', 'संस्कृतच्या सहा ओळी एका राजाची स्तुती करतात. विष्णूचा हा ध्वज त्याने उभारला. बहुधा दुसरा चंद्रगुप्त.'] },
  { en: ['4. The skin', 'Rust that stops rust', 'A film about a twentieth of a millimetre thick. Phosphorus from the old smelting process helped it to form.'],
    mr: ['४. कातडी', 'गंजाला अडवणारा गंज', 'मिलिमीटरच्या सुमारे विसाव्या भागाइतका पातळ थर. जुन्या पद्धतीने लोखंडात राहिलेल्या फॉस्फरसमुळे तो तयार झाला.'] },
  { en: ['5. The hands', 'Please don’t hug', 'Whoever could put their arms round it backwards had a wish free. So many tried that it now has a fence.'],
    mr: ['५. हात', 'कृपया मिठी मारू नका', 'पाठ टेकून मागे हात जुळले, की इच्छा पूर्ण होते म्हणे! इतक्यांनी करून पाहिले, की आता भोवती कुंपण आहे.'] },
];

export default function SkinOfIron() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg lohastambh-svg" viewBox="0 0 280 260" aria-hidden="true">
          <path className="fg-line" d="M8 236H272" />
          <path className="lohastambh-ground" d="M8 238H272V256H8Z" />
          <g opacity={selected === 0 ? 0.25 : 1}><path className="lohastambh-iron" d="M84 236L89 62H119L124 236Z" /><path className="lohastambh-cap" d="M86 62V54H122V62ZM90 54C84 42 124 42 118 54ZM92 44V36H116V44ZM88 36V24H120V36Z" /></g>
          {selected === 0 && <g><path className="fg-wood" d="M150 236V168C150 146 168 138 186 138S222 146 222 168V236Z" /><path className="fg-fire" d="M168 236C160 212 176 204 180 184C190 196 188 206 194 212C198 206 198 200 197 194C210 208 212 224 204 236Z" /><path className="lohastambh-lump" d="M34 236C26 218 38 206 50 210C62 200 78 212 72 224C78 230 74 236 70 236Z" /></g>}
          {selected === 1 && <g><path className="lohastambh-weld" d="M85 200Q104 192 123 200M86 164Q104 156 122 164M87 128Q104 120 121 128M88 94Q104 86 120 94" /><g transform="rotate(-28 170 130)"><path className="fg-wood" d="M150 126H246V135H150Z" /><path className="fg-ink" d="M132 106H160V156H132Z" /></g><path className="lohastambh-spark" d="M132 122L142 112M130 134H144M132 146L142 156" /></g>}
          {selected === 2 && <g><path className="fg-paper" d="M152 70H262V158H152Z" /><path className="fg-line" d="M124 114H152" /><path className="lohastambh-text" d="M164 84H250M164 97H246M164 110H250M164 123H242M164 136H250M164 149H226" /></g>}
          {selected === 3 && <g><path className="fg-line" d="M120 116L158 116" /><circle className="fg-paper" cx="210" cy="118" r="54" /><clipPath id="lohastambh-c"><circle cx="210" cy="118" r="51" /></clipPath><g clipPath="url(#lohastambh-c)"><path className="lohastambh-iron" d="M156 60H200V180H156Z" /><path className="lohastambh-film" d="M200 60H218V180H200Z" /><g className="lohastambh-drop"><path d="M236 84C228 96 230 104 237 104S246 96 236 84ZM250 112C242 124 244 132 251 132S260 124 250 112ZM234 136C226 148 228 156 235 156S244 148 234 136Z" /></g></g></g>}
          {selected === 4 && <g><g className="fg-red"><circle cx="146" cy="142" r="12" /><path d="M130 236V176C130 160 136 156 146 156S162 160 162 176V236Z" /></g><path className="lohastambh-arm" d="M146 170Q100 148 72 176" /><g className="fg-line"><path d="M20 236V206M56 236V206M184 236V206M220 236V206M256 236V206M14 212H62M178 212H264M14 224H62M178 224H264" /></g></g>}
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'सोळाशे उन्हाळे-पावसाळे, आणि गंज जवळजवळ नाहीच. कसा?' : 'Sixteen hundred summers and monsoons, and hardly any rust. Why?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'जवळून पाहा' : 'Look closer'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel lohastambh-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="lohastambh-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'ढोबळ चित्र, मापात नाही. हा थर प्रत्यक्षात कितीतरी पातळ आहे.'
          : 'Drawn freely, not to scale. The film is far thinner than it looks here.'}
      </figcaption>
    </figure>
  );
}
