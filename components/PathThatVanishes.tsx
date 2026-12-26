'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { en: ['With a guru?', 'Then you follow, and don’t look', 'He had been groomed as a “World Teacher” himself. On 3 August 1929 he dissolved the Order founded for him: “I do not want followers.”'],
    mr: ['गुरूबरोबर?', 'मग तुम्ही मागे चालता, पाहत नाही', '‘जगद्गुरू’ म्हणून त्यांनाच घडवले जात होते. त्यांच्यासाठी स्थापन झालेला संघ त्यांनी ३ ऑगस्ट १९२९ ला स्वतःच विसर्जित केला: ‘मला अनुयायी नकोत.’'] },
  { en: ['With a book?', 'Then you know the words', 'The word “tree” is not the tree. Whoever has the word ready often no longer looks up.'],
    mr: ['पुस्तकाने?', 'मग तुम्हाला शब्द कळतात', '‘झाड’ हा शब्द म्हणजे झाड नाही. शब्द तयार असला, की वर बघायचेच राहून जाते.'] },
  { en: ['With a method?', 'Then you practise what you expect', 'Ten steps to silence? What you find at the end is what the method promised at the beginning.'],
    mr: ['पद्धतीने?', 'मग अपेक्षित तेच मिळते', 'शांततेकडे जाणाऱ्या दहा पायऱ्या? पद्धतीत सुरुवातीलाच जे गृहीत धरलेले असते, तेच शेवटी सापडते.'] },
  { en: ['With a faith?', 'Then you are comforted', 'Faith gives comfort and belonging. But it also divides: mine and yours. He wanted to see what is there without it.'],
    mr: ['श्रद्धेने?', 'मग धीर मिळतो', 'श्रद्धा आधार देते, आपलेपणा देते. पण ती माझी आणि तुझी अशी वाटणीही करते. तिच्याशिवाय काय दिसते, ते त्यांना पाहायचे होते.'] },
  { en: ['And without a path?', '“Truth is a pathless land”', 'Look at your anger as you look at a cloud. Don’t condemn it, don’t justify it. Just look.'],
    mr: ['वाटेशिवाय?', '‘सत्य हा वाट नसलेला प्रदेश आहे’', 'ढगाकडे पाहता, तसे स्वतःच्या रागाकडे पाहा. चूक म्हणू नका, बरोबर म्हणू नका. फक्त पाहा.'] },
];
const PATHS = ['M140 190C120 160 60 150 36 100', 'M140 190C132 150 96 126 98 84', 'M140 190C150 150 182 126 182 84', 'M140 190C160 160 222 150 246 100'];

export default function PathThatVanishes() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vaat-svg" viewBox="0 0 280 210" aria-hidden="true">
          <path className="vaat-hill" d="M0 104C40 70 78 92 112 74S200 60 232 82S270 92 280 88V210H0Z" />
          <circle className="vaat-moon" cx="140" cy="38" r="17" />
          {PATHS.map((d, i) => <path key={d} className={selected === 4 || i < selected ? 'vaat-path is-gone' : i === selected ? 'vaat-path is-now' : 'vaat-path'} d={d} />)}
          <circle className="vaat-one" cx="140" cy="176" r="5" />
          <path className="vaat-one" d="M131 198C131 182 149 182 149 198Z" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'टेकडीवर जाणाऱ्या चार वाटा आहेत. एक धरून पाहा, आणि तिचे काय होते ते बघा.' : 'Four paths lead up the hill. Try one, and watch what happens to it.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'वाट निवडा' : 'Choose a path'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel vaat-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vaat-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'आशय आमच्या शब्दांत. अवतरणातली दोन वाक्ये १९२९ च्या भाषणातली आहेत.'
          : 'Retold in our words. The two sentences in quotation marks come from the speech of 1929.'}
      </figcaption>
    </figure>
  );
}
