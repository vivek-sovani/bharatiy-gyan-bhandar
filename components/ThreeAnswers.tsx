'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { say: { en: ['Nobody. It has no beginning and no end.', 'Ask rather: how does suffering arise?', 'The One, Kartā Purakh, the Maker.'], mr: ['कोणीच नाही. त्याला आरंभ नाही, अंत नाही.', 'त्यापेक्षा विचारा: दुःख कसे निर्माण होते?', 'एकाने. कर्ता पुरख.'] },
    en: ['Who made the world?', 'Three answers, one question', 'Two of them say: look for causes, not for a maker. The third says: there is only One, and everything comes from there.'],
    mr: ['हे जग कोणी केले?', 'प्रश्न एक, उत्तरे तीन', 'दोघे म्हणतात: कर्ता शोधू नका, कारणे शोधा. तिसरा म्हणतो: एकच आहे, आणि सगळे त्याच्यातून.'] },
  { say: { en: ['A jīva, a soul of your own, weighed down by karma.', 'A stream of changes. There is no fixed core.', 'A light, jot, from the One.'], mr: ['जीव. तुमचा स्वतःचा, पण कर्माने जड झालेला.', 'बदलांचा प्रवाह. आत कायमचे असे काही नाही.', 'त्या एकाची ज्योत.'] },
    en: ['Who am I?', 'Here they part company', 'A soul of one’s own, no lasting self, a light from the One: at this point the three are furthest from each other.'],
    mr: ['मी कोण?', 'इथे वाटा वेगळ्या', 'प्रत्येकाचा स्वतंत्र जीव, कायम असा ‘मी’ नाहीच, किंवा त्या एकाचीच ज्योत. इथे तिघे एकमेकांपासून सर्वांत दूर.'] },
  { say: { en: ['Harm no living being, not even in thought.', 'Walk the middle way, attentively.', 'Remember the Name, work honestly, share with others.'], mr: ['कोणत्याही जिवाला दुखवू नका, मनातही नाही.', 'मध्यम मार्गाने, सावधपणे चाला.', 'नाम जपा, कष्टाने कमवा, वाटून खा.'] },
    en: ['What should I do?', 'Now they come together again', 'Don’t harm, think clearly, share. One could practise all three on the same day.'],
    mr: ['मी काय करावे?', 'इथे तिघे पुन्हा जवळ येतात', 'दुखवू नका, नीट पाहा, वाटून खा. तिन्ही एकाच दिवशी जमण्यासारखे!'] },
  { say: { en: ['Ardhamāgadhī, a language of the east.', 'Pali, close to the spoken tongues.', 'Punjabi and the poets’ mixed language, in Gurmukhī script.'], mr: ['अर्धमागधी, पूर्वेकडची बोली.', 'पाली, बोलीभाषांच्या जवळची.', 'पंजाबी आणि संतांची मिश्र भाषा, गुरुमुखी लिपीत.'] },
    en: ['Which language?', 'Not in Sanskrit', 'All three began in the language of the people. That was a decision: everyone should understand.'],
    mr: ['भाषा कोणती?', 'संस्कृत नाही!', 'तिघांचीही सुरुवात लोकांच्या भाषेत झाली. तो ठरवून घेतलेला निर्णय होता: सगळ्यांना कळले पाहिजे.'] },
  { say: { en: ['Monks and nuns, laymen and laywomen: four pillars of one community.', 'The barber Upāli became a monk before the princes.', 'Everybody sits in one row and eats the same meal: the laṅgar.'], mr: ['साधू, साध्वी, श्रावक, श्राविका: संघाचे चार खांब.', 'राजपुत्रांच्या आधी न्हावी उपालीला दीक्षा मिळाली.', 'लंगर. सगळे एका पंगतीत, सगळ्यांना तेच जेवण.'] },
    en: ['Who may join?', 'The door stands open', 'Birth does not decide, they all said. In practice it was often harder, among their followers too.'],
    mr: ['कोणाला प्रवेश?', 'प्रवेश सगळ्यांना', 'जन्मावरून काही ठरत नाही, असे तिघेही म्हणाले. पण ते आचरणात आणणे त्यांच्या अनुयायांनाही अवघड गेले.'] },
];
const WHO = { en: ['Jain Āgamas', 'Tipiṭaka', 'Gurū Granth Sāhib'], mr: ['जैन आगम', 'त्रिपिटक', 'गुरू ग्रंथ साहिब'] };

export default function ThreeAnswers() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <div className="tighe-books">
          {WHO[mr ? 'mr' : 'en'].map((w, i) => (
            <div key={w} className={`tighe-book is-${i + 1}`}>
              <strong>{w}</strong>
              <p>{item.say[mr ? 'mr' : 'en'][i]}</p>
            </div>
          ))}
        </div>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'तीन ग्रंथ शेजारी-शेजारी ठेवले आहेत. तिघांना एकच प्रश्न विचारा.' : 'Three books sit side by side. Ask them all the same question.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रश्न निवडा' : 'Choose a question'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel tighe-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="tighe-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'प्रत्येक उत्तर म्हणजे आमचे एक वाक्य. त्याच्यामागे अख्खे ग्रंथालय आहे.'
          : 'Each answer is a single sentence of ours. Behind it stands a whole library.'}
      </figcaption>
    </figure>
  );
}
