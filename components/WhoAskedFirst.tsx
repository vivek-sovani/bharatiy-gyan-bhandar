'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

const ASKERS = [
  { id: 'shulba',
    icon: <><path className="sawal-line" d="M30 118h100M42 118V88h76v30M56 88V62h48v26" /><path className="sawal-warm" d="M80 60c-14-12-6-24 0-36 6 12 14 24 0 36z" /></>,
    en: ['The priest', '“How do I get a perfect corner?”', 'The fire altar has to be exact, and all he has is a rope and some pegs. Answer: tie knots so that the sides are 3, 4 and 5.', 'Śulba-sūtras'],
    mr: ['यज्ञ करणारा', '“काटकोन अचूक कसा काढू?”', 'वेदीचे माप चुकता कामा नये, आणि हातात फक्त दोरी नि खुंट्या. उत्तर: दोरीला गाठी अशा मारा, की बाजू ३, ४ आणि ५ होतील.', 'शुल्बसूत्रे'] },
  { id: 'pingala',
    icon: <><path className="sawal-heavy" d="M30 50h30M96 50h30M30 80h30M66 80h30" /><path className="sawal-light" d="M68 50h12M104 80h12M30 110h12M50 110h12M70 110h30" /></>,
    en: ['The poet', '“How many rhythms are there?”', 'A syllable is short or long. How many different lines of four syllables can one make? Answer: sixteen, and a rule for finding any one of them.', 'Piṅgala'],
    mr: ['कवी', '“चाली एकूण किती?”', 'अक्षर एक तर लघु, नाहीतर गुरू. मग चार अक्षरांच्या किती वेगळ्या ओळी होतील? उत्तर: सोळा. आणि त्यांतली कोणतीही एक शोधून काढायचा नियमही.', 'पिंगल'] },
  { id: 'aryabhata',
    icon: <><circle className="sawal-line" cx="80" cy="80" r="46" /><path className="sawal-line" d="M80 34v92M34 80h92" /><circle className="sawal-gold" cx="118" cy="54" r="7" /><circle className="sawal-warm" cx="80" cy="80" r="10" /></>,
    en: ['The calendar-maker', '“Where will the moon be?”', 'Feasts, weddings and sowing all wait for his answer. Answer: a table of sines, a good circle, and the bold thought that it is we who turn.', 'Āryabhaṭa'],
    mr: ['पंचांगकर्ता', '“चंद्र त्या दिवशी कुठे असेल?”', 'सण, लग्न, पेरणी, सगळे त्याच्या उत्तरासाठी थांबलेले असते. उत्तर: ‘ज्या’ म्हणजे साइनचे कोष्टक, वर्तुळाचे नेमके माप, आणि ‘फिरतो आहोत ते आपणच’ हा धाडसी विचार.', 'आर्यभट'] },
  { id: 'brahmagupta',
    icon: <><path className="sawal-line" d="M80 34v84M56 118h48M36 52h88" /><path className="sawal-line" d="M36 52l-14 30h28zM124 52l-14 30h28z" /><circle className="sawal-gold" cx="36" cy="76" r="6" /><circle className="sawal-hole" cx="124" cy="76" r="6" /></>,
    en: ['Anyone with a debt', '“What is less than nothing?”', 'You own two coins and owe five. What do you have? Answer: a debt of three. With that, numbers go on below zero.', 'Brahmagupta'],
    mr: ['कर्जदार', '“काहीच नसण्यापेक्षा कमी काय?”', 'जवळ दोन नाणी आहेत आणि देणे आहे पाच नाण्यांचे. मग तुमच्याकडे आहे किती? उत्तर: तीन नाण्यांचे ऋण. आणि इथून संख्या शून्याच्या खाली उतरल्या.', 'ब्रह्मगुप्त'] },
  { id: 'bhaskara',
    icon: <><ellipse className="sawal-gold" cx="76" cy="84" rx="26" ry="17" /><path className="sawal-line" d="M66 69v30M78 67v34M90 71v26M102 84l12 0M72 66c-16-26 8-34 12-2M80 66c10-30 34-18 8 2" /></>,
    en: ['The pupil', '“Does this have to be so dull?”', 'No. Answer: count bees on jasmine, a peacock after a snake, a lotus in the wind. Maths as a poem to a girl named Līlāvatī.', 'Bhāskara'],
    mr: ['विद्यार्थी', '“गणित इतके रुक्ष का असते?”', 'नसतेच मुळी. उत्तर: जाईवरचे भुंगे मोजा, सापामागे धावणारा मोर पाहा, वाऱ्याने झुकलेले कमळ पाहा. लीलावती नावाच्या मुलीला कवितेतून सांगितलेले गणित.', 'भास्कराचार्य'] },
  { id: 'kerala',
    icon: <><circle className="sawal-line" cx="80" cy="78" r="46" /><path className="sawal-warm-line" d="M80 32l40 23v46l-40 23-40-23V55z" /><path className="sawal-gold-line" d="M80 32l23 6 17 17 6 23-6 23-17 17-23 6-23-6-17-17-6-23 6-23 17-17z" /></>,
    en: ['The impatient astronomer', '“When does the circle come out exactly?”', 'Never. Answer: write it as a sum without end, and work out how much is still missing when you stop.', 'Mādhava and his school'],
    mr: ['उतावळा ज्योतिषी', '“वर्तुळाचे अगदी अचूक माप कधी मिळेल?”', 'कधीच नाही. उत्तर: न संपणारी बेरीज मांडा, आणि थांबाल तिथे किती उरले आहे तेही काढा.', 'माधव आणि त्यांची परंपरा'] },
];

export default function WhoAskedFirst() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const asker = ASKERS[selected];
  const [, question, answer, answeredBy] = mr ? asker.mr : asker.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg sawal-svg" viewBox="0 0 160 150" aria-hidden="true"><g key={asker.id}>{asker.icon}</g></svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'गणिताची सुरुवात प्रश्नातून होते. कोणाचा प्रश्न ऐकायचा?' : 'Mathematics begins with somebody’s question. Whose would you like to hear?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रश्न विचारणारा निवडा' : 'Choose who asks'}>
            {ASKERS.map((a, i) => (
              <button key={a.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? a.mr : a.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel sawal-panel" aria-live="polite">
            <h3>{question}</h3>
            <p className="sawal-text">{answer}</p>
            <Link href={`/sciences/${asker.id}/`}>{answeredBy} →</Link>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'प्रश्न आपल्या शब्दांत मांडले आहेत. उत्तरे त्या त्या ग्रंथांतली आहेत.'
          : 'The questions are put in our words. The answers come from the texts themselves.'}
      </figcaption>
    </figure>
  );
}
