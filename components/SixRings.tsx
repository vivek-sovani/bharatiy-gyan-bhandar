'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['1. The beginning', 'Where do living beings come from?', 'Kabandhī looks far out: to sun and moon, to matter and life.'],
    mr: ['१. सुरुवात', 'हे सगळे जीव आले कुठून?', 'कबंधी यांची नजर दूर जाते: सूर्य आणि चंद्र, अन्न आणि प्राण.'] },
  { en: ['2. The powers', 'Who holds the body together?', 'Bhārgava asks. Eye, ear and speech boast. Then breath gets up to leave, and all of them have to go with it.'],
    mr: ['२. शक्ती', 'शरीर कोण धरून ठेवते?', 'भार्गव विचारतात. डोळे, कान, वाणी, सगळे बढाया मारतात. मग प्राण उठून निघतो, आणि सगळ्यांनाच त्याच्यामागे जावे लागते!'] },
  { en: ['3. The breath', 'And where does the breath come from?', 'Kausalya asks. From the self, “like the shadow of a person”.'],
    mr: ['३. प्राण', 'हा प्राण तरी कुठून येतो?', 'कौसल्य विचारतात. आत्म्यापासून, ‘माणसाची सावली पडावी तसा’.'] },
  { en: ['4. Sleep', 'Who is awake while we sleep?', 'Gārgya asks. The senses withdraw like rays at sunset. But the fires of breath keep watch in the city.'],
    mr: ['४. झोप', 'झोपेत जागे कोण असते?', 'गार्ग्य विचारतात. सूर्यास्ताला किरणे मागे फिरतात, तशी इंद्रिये आत येतात. पण या नगरीत प्राणाचे अग्नी जागे असतात.'] },
  { en: ['5. Oṃ', 'What does one gain with a single syllable?', 'Satyakāma asks. As much as one meditates on: this world, the moon’s, or the highest.'],
    mr: ['५. ॐ', 'एका अक्षराच्या ध्यानाने काय मिळते?', 'सत्यकाम विचारतात. जितके ध्यान खोल, तितके: हा लोक, चंद्राचा लोक, किंवा परम तत्त्व.'] },
  { en: ['6. The centre', 'Where is the person of sixteen parts?', 'Sukeśā asks. Here, inside the body. As rivers lose their names in the sea, so the parts go into him.'],
    mr: ['६. केंद्र', 'सोळा कलांचा पुरुष कुठे असतो?', 'सुकेशा विचारतात. इथेच, शरीरात. नद्या समुद्रात गेल्या, की त्यांची नावे उरत नाहीत. तशा या कला त्याच्यात मिळतात.'] },
];

export default function SixRings() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg saha-svg" viewBox="0 0 220 220" aria-hidden="true">
          {[104, 88, 72, 56, 40, 22].map((r, i) => <circle key={r} className={i === selected ? 'fg-gold' : i < selected ? 'fg-dim' : 'fg-paper'} cx="110" cy="110" r={r} />)}
          {selected === 5 ? null : <circle className="fg-ink" cx="110" cy="110" r="4" />}
          <text className="fg-big" x="110" y="118">{selected === 4 ? 'ॐ' : ''}</text>
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'सहा प्रश्न, आणि प्रत्येक प्रश्न एक वर्तुळ आत नेणारा.' : 'Six questions, and each goes one ring further in.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रश्न निवडा' : 'Choose a question'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel saha-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="saha-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'वर्तुळे आमची. प्रश्नांचा क्रम मात्र उपनिषदातलाच.'
          : 'The rings are our drawing. The order of the questions is that of the text.'}
      </figcaption>
    </figure>
  );
}
