'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const FORMS: { id: string; name: Text; deva: string; water: Text; text: Text }[] = [
  { id: 'para', name: { en: 'Beyond', mr: 'पलीकडचा' }, deva: 'पर', water: { en: 'Water at the edge of the universe', mr: 'ब्रह्मांडाच्या कडेचे पाणी' }, text: { en: 'Nārāyaṇa in Vaikuṇṭha, beyond time. Only the freed souls see him there. There is plenty of water, but how will a thirsty person get to it?', mr: 'काळाच्या पलीकडे, वैकुंठात असलेला नारायण. तिथे त्याला फक्त मुक्त जीव पाहतात. पाणी भरपूर आहे, पण तहानलेल्याने तिथे जायचे कसे?' } },
  { id: 'vyuha', name: { en: 'Unfolding', mr: 'विस्तारलेला' }, deva: 'व्यूह', water: { en: 'The ocean of milk', mr: 'क्षीरसागर' }, text: { en: 'He unfolds as four: Vāsudeva, Saṃkarṣaṇa, Pradyumna and Aniruddha. They create the world and look after it. The gods go to that shore with their complaints. You and I cannot.', mr: 'तो चार रूपांनी विस्तारतो: वासुदेव, संकर्षण, प्रद्युम्न आणि अनिरुद्ध. ते जग घडवतात आणि सांभाळतात. गाऱ्हाणी घेऊन देव या क्षीरसागराच्या किनाऱ्यावर जातात. आपल्याला काही जाता येत नाही.' } },
  { id: 'vibhava', name: { en: 'Coming down', mr: 'अवतरलेला' }, deva: 'विभव', water: { en: 'A river in flood', mr: 'पूर आलेली नदी' }, text: { en: 'Rāma, Kṛṣṇa, Narasiṃha. The water comes right up to the door! But a flood goes down again. Those who lived at that time could drink. We were born too late.', mr: 'राम, कृष्ण, नरसिंह. पाणी थेट दारापर्यंत येते! पण पूर ओसरतोच. त्या काळी जे होते, त्यांची तहान भागली. आपण मात्र उशिरा जन्मलो.' } },
  { id: 'antaryamin', name: { en: 'Within', mr: 'आतला' }, deva: 'अन्तर्यामी', water: { en: 'Water under the ground', mr: 'जमिनीखालचे पाणी' }, text: { en: 'He sits in every heart, closer than anyone. But to drink this water you must dig. That is the work of yogis, and it takes time and good tools.', mr: 'तो प्रत्येकाच्या हृदयात आहे, सगळ्यांत जवळ. पण हे पाणी प्यायचे तर खणावे लागते. ते योग्यांचे काम. त्याला वेळ लागतो, आणि चांगली अवजारेही.' } },
  { id: 'archa', name: { en: 'In the image', mr: 'मूर्तीतला' }, deva: 'अर्चा', water: { en: 'The pool that the flood left behind', mr: 'पुराने मागे ठेवलेले तळे' }, text: { en: 'He lives in a temple, or on a shelf in your house. He lets himself be bathed and dressed, and eats when you feed him. The greatest makes himself the smallest. Bend down and drink.', mr: 'तो मंदिरात राहतो, किंवा आपल्याच घरच्या देव्हाऱ्यात. आपण अंघोळ घालू, कपडे नेसवू, भरवू, तसे तो करू देतो. सर्वांत मोठा असलेला तो आपल्यासाठी सर्वांत लहान होतो. फक्त वाका, आणि ओंजळ भरून प्या.' } },
];

export default function WaterNearby() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const form = FORMS[selected];
  const cls = (id: string) => `wheel-season jal-part${form.id === id ? ' is-on' : ''}`;
  const pick = (id: string) => () => setSelected(FORMS.findIndex((f) => f.id === id));

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg jal-svg" viewBox="0 0 360 310" aria-hidden="true">
          <g className={cls('para')} onClick={pick('para')}>
            <path d="M10 62 C80 4 280 4 350 62 L350 40 C280 -14 80 -14 10 40 Z" />
          </g>
          <path className="jal-stars" d="M60 74 v.1 M120 54 v.1 M180 70 v.1 M236 52 v.1 M300 76 v.1 M90 96 v.1 M270 98 v.1" />
          <g className={cls('vyuha')} onClick={pick('vyuha')}>
            <path d="M206 140 Q216 130 226 140 T246 140 T266 140 T286 140 T306 140 T326 140 T350 140 V164 H206 Z" />
            <path className="jal-line" d="M258 134 V118 M270 134 V112 M282 134 V112 M294 134 V118" />
          </g>
          <path className="jal-earth" d="M10 190 L70 190 C90 190 96 206 116 206 H204 C216 206 220 190 232 190 H350 V300 H10 Z" />
          <g className={cls('vibhava')} onClick={pick('vibhava')}>
            <path d="M350 168 C320 172 312 182 288 182 C262 182 262 190 236 190 H350 Z M10 160 C24 164 30 178 46 182 L58 190 H10 Z" />
          </g>
          <g className={cls('archa')} onClick={pick('archa')}>
            <path d="M104 208 H214 C206 232 116 232 104 208 Z" />
            <path className="jal-shrine" d="M212 190 V160 H232 V190 Z M208 160 L222 142 L236 160 Z" />
          </g>
          <g className={cls('antaryamin')} onClick={pick('antaryamin')}>
            <path d="M30 262 C80 246 280 246 332 262 C290 284 80 284 30 262 Z" />
          </g>
          <g className="jal-person" transform={form.id === 'archa' ? 'translate(4 6)' : undefined}>
            {form.id === 'archa' ? (
              <><circle cx={106} cy={168} r={8} /><path d="M78 196 C78 176 88 170 100 176 M78 196 L92 192 L96 200 M98 178 L116 200 M94 180 L112 204" /></>
            ) : (
              <><circle cx={84} cy={136} r={8} /><path d="M84 144 V170 M84 170 L76 190 M84 170 L92 190 M84 152 L98 160 M84 152 L72 162" /></>
            )}
          </g>
          {form.id === 'antaryamin' && <path className="jal-dig" d="M84 192 V252 M78 244 L84 254 L90 244" />}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'रूप निवडा' : 'Choose a form'}>
            {FORMS.map((f, i) => (
              <button key={f.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{f.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel jal-panel" aria-live="polite">
            <p className="murti-term deva-only" lang="sa">{form.deva}</p>
            <h3>{form.water[lang]}</h3>
            <p className="jal-text">{form.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पाच रूपांची कल्पना पाञ्चरात्रातली. पाण्याचा दृष्टांत तमिळ आचार्य पिळ्ळै लोकाचार्य यांचा (श्रीवचनभूषण, सूत्र ३९).'
          : 'The five forms come from the Pāñcarātra. The comparison with water is by the Tamil teacher Piḷḷai Lokācārya (Śrīvacana-bhūṣaṇam, sūtra 39).'}
      </figcaption>
    </figure>
  );
}
