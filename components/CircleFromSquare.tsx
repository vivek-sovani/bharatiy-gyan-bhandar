'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const H = 62;
const DIAG = H * Math.SQRT2;
const R = H + (DIAG - H) / 3;

const STEPS = [
  { en: ['Begin with the square', 'Knock a peg into the exact middle. This is the altar you have. You need a round one that covers just as much ground.'],
    mr: ['आधी चौरस', 'बरोबर मधोमध खुंटी ठोका. ही झाली चौरस वेदी. आता तितकीच जागा घेणारी गोल वेदी हवी आहे.'] },
  { en: ['Rope to the corner', 'Tie a rope to the peg and pull it to a corner. That is too long. A circle this size would swallow the whole square.'],
    mr: ['दोरी कोपऱ्यापर्यंत', 'खुंटीला दोरी बांधा आणि कोपऱ्यापर्यंत ताणा. ही फारच लांब झाली. एवढे वर्तुळ काढले, तर सगळा चौरसच गिळेल.'] },
  { en: ['Swing it round', 'Turn the rope until it points straight at the side. A piece sticks out beyond the edge. That piece is the key.'],
    mr: ['दोरी फिरवा', 'आता दोरी बाजूच्या दिशेने सरळ वळवा. तिचा थोडा भाग चौरसाच्या बाहेर येतो. सगळी गंमत त्या तुकड्यात आहे.'] },
  { en: ['Keep one third', 'Divide what sticks out into three. Keep one part and drop two. Now the rope has the right length.'],
    mr: ['तिसरा भाग ठेवा', 'बाहेर आलेल्या तुकड्याचे तीन भाग करा. एक ठेवा, दोन सोडून द्या. आता दोरी हवी तेवढी झाली.'] },
  { en: ['Draw the circle', 'Walk round once. What the circle loses at the corners it gains at the sides. The areas differ by less than two parts in a hundred.'],
    mr: ['वर्तुळ काढा', 'एक फेरी मारा, झाले. कोपऱ्यांत जेवढे गमावले, तेवढे बाजूंना मिळाले. दोन्ही क्षेत्रफळांत शंभरात दोनाचाही फरक नाही.'] },
];

export default function CircleFromSquare() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [step, setStep] = useState(0);
  const [title, body] = mr ? STEPS[step].mr : STEPS[step].en;
  const last = step === STEPS.length - 1;
  const ropeEnd = step === 1 ? [H, -H] : step === 2 ? [0, -DIAG] : [0, -R];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg vedi-svg" viewBox="-100 -100 200 200" aria-hidden="true">
          <rect className="vedi-square" x={-H} y={-H} width={2 * H} height={2 * H} />
          {step === 2 && <path className="vedi-swing" d={`M${H} ${-H}A${DIAG} ${DIAG} 0 0 0 0 ${-DIAG}`} />}
          {step === 3 && [1, 2, 3].map((k) => <path key={k} className="vedi-tick" d={`M-6 ${-H - ((DIAG - H) * k) / 3}h12`} />)}
          {step === 3 && <path className="vedi-drop" d={`M0 ${-R}V${-DIAG}`} />}
          {last && <circle className="vedi-circle" r={R} />}
          {step > 0 && <path className="vedi-rope" d={`M0 0L${ropeEnd[0]} ${ropeEnd[1]}`} />}
          <circle className="vedi-peg" r="4" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'खुंटी, दोरी आणि पाच पावले. चौरसाचे वर्तुळ करून पाहा.' : 'A peg, a rope and five steps. Turn the square into a circle.'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'पायरी निवडा' : 'Choose a step'}>
            {STEPS.map((s, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === step} onClick={() => setStep(i)}>{mr ? '१२३४५'[i] : i + 1}</button>
            ))}
          </div>
          <div className="wheel-panel vedi-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="vedi-text">{body}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setStep(last ? 0 : step + 1)}>{last ? (mr ? 'पुन्हा पहिल्यापासून' : 'Start again') : (mr ? 'पुढची पायरी' : 'Next step')}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'बौधायनांच्या कृतीप्रमाणे, प्रत्यक्ष मापाने काढलेले चित्र. फरक १.७ टक्के येतो.'
          : 'Drawn to scale, following Baudhāyana’s instructions. The circle comes out 1.7 per cent too large.'}
      </figcaption>
    </figure>
  );
}
