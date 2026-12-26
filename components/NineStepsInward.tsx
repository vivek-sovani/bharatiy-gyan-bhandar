'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STEPS: { id: string; deva: string; name: Text; title: Text; text: Text }[] = [
  { id: 's1', deva: 'त्रैलोक्यमोहन', name: { en: 'The square', mr: 'चौकोन' }, title: { en: 'Three worlds under a spell', mr: 'तिन्ही लोकांची मोहिनी' }, text: { en: 'Four gates and three lines. Here you stand in the ordinary world, with all its attractions. Step in.', mr: 'चार दारे आणि तीन रेषा. इथे तुम्ही साध्या जगातच उभे आहात, त्याच्या सगळ्या मोहांसह. आत या.' } },
  { id: 's2', deva: 'सर्वाशापरिपूरक', name: { en: '16 petals', mr: '१६ पाकळ्या' }, title: { en: 'Every wish fulfilled', mr: 'सगळ्या इच्छा पुऱ्या करणारे' }, text: { en: 'Sixteen petals, as many as the vowels of the alphabet and the digits of the moon.', mr: 'सोळा पाकळ्या. स्वरही सोळा, आणि चंद्राच्या कलाही सोळा.' } },
  { id: 's3', deva: 'सर्वसंक्षोभण', name: { en: '8 petals', mr: '८ पाकळ्या' }, title: { en: 'The one that stirs everything', mr: 'सगळे ढवळून काढणारे' }, text: { en: 'Eight petals. Whoever comes this far, they say, begins to feel shaken inside.', mr: 'आठ पाकळ्या. इथवर आलेला माणूस आतून हलायला लागतो, असे म्हणतात.' } },
  { id: 's4', deva: 'सर्वसौभाग्यदायक', name: { en: '14 triangles', mr: '१४ त्रिकोण' }, title: { en: 'Good fortune', mr: 'सौभाग्य देणारे' }, text: { en: 'The points of the star. Each of these fourteen lies in exactly one of the nine big triangles.', mr: 'ताऱ्याची टोके. या चौदांपैकी प्रत्येक त्रिकोण नऊ मोठ्या त्रिकोणांपैकी बरोबर एकाच्याच आत आहे.' } },
  { id: 's5', deva: 'सर्वार्थसाधक', name: { en: 'Outer 10', mr: 'बाहेरचे १०' }, title: { en: 'Every aim achieved', mr: 'सगळे हेतू साधणारे' }, text: { en: 'Ten more, and now each of them lies in three big triangles at once.', mr: 'आणखी दहा. आता यातला प्रत्येक त्रिकोण एकाच वेळी तीन मोठ्या त्रिकोणांत आहे.' } },
  { id: 's6', deva: 'सर्वरक्षाकर', name: { en: 'Inner 10', mr: 'आतले १०' }, title: { en: 'Protection', mr: 'रक्षण करणारे' }, text: { en: 'Ten again, smaller and closer together. Each is covered by five.', mr: 'पुन्हा दहा, अधिक लहान आणि दाट. प्रत्येकावर पाच मोठ्या त्रिकोणांचे छत्र.' } },
  { id: 's7', deva: 'सर्वरोगहर', name: { en: '8 triangles', mr: '८ त्रिकोण' }, title: { en: 'All ills removed', mr: 'सगळे रोग दूर करणारे' }, text: { en: 'Eight, each inside seven. The outer noise is far away now.', mr: 'आठ त्रिकोण, आणि त्यांतला प्रत्येक सात मोठ्या त्रिकोणांच्या आत. बाहेरचा गोंगाट आता दूर राहिला.' } },
  { id: 's8', deva: 'सर्वसिद्धिप्रद', name: { en: '1 triangle', mr: '१ त्रिकोण' }, title: { en: 'Every power', mr: 'सगळ्या सिद्धी देणारे' }, text: { en: 'Only one is left. It is the single spot that lies inside all nine triangles. All that was apart meets here.', mr: 'एकच उरला. नऊच्या नऊ त्रिकोणांच्या आत असलेली ही एकमेव जागा. वेगळे असलेले सगळे इथे एकत्र येते.' } },
  { id: 's9', deva: 'सर्वानन्दमय', name: { en: 'The point', mr: 'बिंदू' }, title: { en: 'Nothing but bliss', mr: 'निव्वळ आनंद' }, text: { en: 'The point has no size at all. Here the Goddess sits. The whole drawing has come out of it, and it goes back into it.', mr: 'बिंदूला आकारच नसतो. इथे देवी बसलेली असते. सगळे चित्र इथूनच निघाले, आणि इथेच परत येते.' } },
];

// Solved numerically so that every triple crossing is exact; rings are the areas covered by 1, 3, 5, 7 and 9 of the triangles.
const NINE = 'M-59.3 -69.9 H59.3 L0 9 Z M-69.1 -46.5 H69.1 L0 71.8 Z M-96.5 -26.4 H96.5 L0 100 Z M-32.4 -16.9 H32.4 L0 47.3 Z M-26.8 -5.9 H26.8 L0 24.4 Z M-36.7 9 H36.7 L0 -46.5 Z M-97 24.4 H97 L0 -100 Z M-71.7 47.3 H71.7 L0 -69.9 Z M-53.5 71.8 H53.5 L0 -26.4 Z';
const SHAPES = [
  'M-160 -160 H-24 V-172 H-40 V-184 H40 V-172 H24 V-160 H160 V-24 H172 V-40 H184 V40 H172 V24 H160 V160 H24 V172 H40 V184 H-40 V172 H-24 V160 H-160 V24 H-172 V40 H-184 V-40 H-172 V-24 H-160 Z',
  'M-23.6 -118.7 C-26.7 -134.5 -9.8 -137.9 0.0 -144.0 C9.8 -137.9 26.7 -134.5 23.6 -118.7 Z M23.6 -118.7 C26.7 -134.5 43.8 -131.1 55.1 -133.0 C61.8 -123.7 76.2 -114.0 67.2 -100.6 Z M67.2 -100.6 C76.2 -114.0 90.6 -104.4 101.8 -101.8 C104.4 -90.6 114.0 -76.2 100.6 -67.2 Z M100.6 -67.2 C114.0 -76.2 123.7 -61.8 133.0 -55.1 C131.1 -43.8 134.5 -26.7 118.7 -23.6 Z M118.7 -23.6 C134.5 -26.7 137.9 -9.8 144.0 0.0 C137.9 9.8 134.5 26.7 118.7 23.6 Z M118.7 23.6 C134.5 26.7 131.1 43.8 133.0 55.1 C123.7 61.8 114.0 76.2 100.6 67.2 Z M100.6 67.2 C114.0 76.2 104.4 90.6 101.8 101.8 C90.6 104.4 76.2 114.0 67.2 100.6 Z M67.2 100.6 C76.2 114.0 61.8 123.7 55.1 133.0 C43.8 131.1 26.7 134.5 23.6 118.7 Z M23.6 118.7 C26.7 134.5 9.8 137.9 0.0 144.0 C-9.8 137.9 -26.7 134.5 -23.6 118.7 Z M-23.6 118.7 C-26.7 134.5 -43.8 131.1 -55.1 133.0 C-61.8 123.7 -76.2 114.0 -67.2 100.6 Z M-67.2 100.6 C-76.2 114.0 -90.6 104.4 -101.8 101.8 C-104.4 90.6 -114.0 76.2 -100.6 67.2 Z M-100.6 67.2 C-114.0 76.2 -123.7 61.8 -133.0 55.1 C-131.1 43.8 -134.5 26.7 -118.7 23.6 Z M-118.7 23.6 C-134.5 26.7 -137.9 9.8 -144.0 0.0 C-137.9 -9.8 -134.5 -26.7 -118.7 -23.6 Z M-118.7 -23.6 C-134.5 -26.7 -131.1 -43.8 -133.0 -55.1 C-123.7 -61.8 -114.0 -76.2 -100.6 -67.2 Z M-100.6 -67.2 C-114.0 -76.2 -104.4 -90.6 -101.8 -101.8 C-90.6 -104.4 -76.2 -114.0 -67.2 -100.6 Z M-67.2 -100.6 C-76.2 -114.0 -61.8 -123.7 -55.1 -133.0 C-43.8 -131.1 -26.7 -134.5 -23.6 -118.7 Z',
  'M-38.3 -92.4 C-43.9 -106.0 -16.3 -114.6 0.0 -121.0 C16.3 -114.6 43.9 -106.0 38.3 -92.4 Z M38.3 -92.4 C43.9 -106.0 69.5 -92.6 85.6 -85.6 C92.6 -69.5 106.0 -43.9 92.4 -38.3 Z M92.4 -38.3 C106.0 -43.9 114.6 -16.3 121.0 0.0 C114.6 16.3 106.0 43.9 92.4 38.3 Z M92.4 38.3 C106.0 43.9 92.6 69.5 85.6 85.6 C69.5 92.6 43.9 106.0 38.3 92.4 Z M38.3 92.4 C43.9 106.0 16.3 114.6 0.0 121.0 C-16.3 114.6 -43.9 106.0 -38.3 92.4 Z M-38.3 92.4 C-43.9 106.0 -69.5 92.6 -85.6 85.6 C-92.6 69.5 -106.0 43.9 -92.4 38.3 Z M-92.4 38.3 C-106.0 43.9 -114.6 16.3 -121.0 0.0 C-114.6 -16.3 -106.0 -43.9 -92.4 -38.3 Z M-92.4 -38.3 C-106.0 -43.9 -92.6 -69.5 -85.6 -85.6 C-69.5 -92.6 -43.9 -106.0 -38.3 -92.4 Z',
  'M-41.7 -46.5 L-23.4 -69.9 L-59.3 -69.9 Z M-23.4 -69.9 L23.4 -69.9 L0 -100 Z M41.7 -46.5 L59.3 -69.9 L23.4 -69.9 Z M-57.4 -26.4 L-41.7 -46.5 L-69.1 -46.5 Z M57.4 -26.4 L69.1 -46.5 L41.7 -46.5 Z M-77.1 -1.1 L-57.4 -26.4 L-96.5 -26.4 Z M77.1 -1.1 L96.5 -26.4 L57.4 -26.4 Z M-97 24.4 L-57.7 24.4 L-77.1 -1.1 Z M-71.7 47.3 L-40.2 47.3 L-57.7 24.4 Z M-53.5 71.8 L-21.5 71.8 L-40.2 47.3 Z M0 100 L21.5 71.8 L-21.5 71.8 Z M57.7 24.4 L97 24.4 L77.1 -1.1 Z M40.2 47.3 L71.7 47.3 L57.7 24.4 Z M21.5 71.8 L53.5 71.8 L40.2 47.3 Z',
  'M-26.6 -26.4 L-14.3 -46.5 L-41.7 -46.5 Z M26.6 -26.4 L41.7 -46.5 L14.3 -46.5 Z M-14.3 -46.5 L14.3 -46.5 L0 -69.9 Z M-42.3 -0.7 L-26.6 -26.4 L-57.4 -26.4 Z M-57.7 24.4 L-27.7 24.4 L-42.3 -0.7 Z M-40.2 47.3 L-14.3 47.3 L-27.7 24.4 Z M0 71.8 L14.3 47.3 L-14.3 47.3 Z M42.3 -0.7 L57.4 -26.4 L26.6 -26.4 Z M27.7 24.4 L57.7 24.4 L42.3 -0.7 Z M14.3 47.3 L40.2 47.3 L27.7 24.4 Z',
  'M-19.5 -16.9 L-13.3 -26.4 L-26.6 -26.4 Z M19.5 -16.9 L26.6 -26.4 L13.3 -26.4 Z M-13.3 -26.4 L13.3 -26.4 L0 -46.5 Z M-26.8 -5.9 L-19.5 -16.9 L-32.4 -16.9 Z M26.8 -5.9 L32.4 -16.9 L19.5 -16.9 Z M-36.7 9 L-19.3 9 L-26.8 -5.9 Z M-27.7 24.4 L-11.6 24.4 L-19.3 9 Z M0 47.3 L11.6 24.4 L-11.6 24.4 Z M19.3 9 L36.7 9 L26.8 -5.9 Z M11.6 24.4 L27.7 24.4 L19.3 9 Z',
  'M-11.2 -5.9 L-5.2 -16.9 L-19.5 -16.9 Z M11.2 -5.9 L19.5 -16.9 L5.2 -16.9 Z M-5.2 -16.9 L5.2 -16.9 L0 -26.4 Z M-17.1 5.1 L-11.2 -5.9 L-26.8 -5.9 Z M17.1 5.1 L26.8 -5.9 L11.2 -5.9 Z M-19.3 9 L-13.6 9 L-17.1 5.1 Z M0 24.4 L13.6 9 L-13.6 9 Z M13.6 9 L19.3 9 L17.1 5.1 Z',
  'M0 9 L11.2 -5.9 L-11.2 -5.9 Z',
];

export default function NineStepsInward() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const now = STEPS[selected];
  const last = selected === STEPS.length - 1;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg srichakra-svg" viewBox="-190 -190 380 380" aria-hidden="true">
          {SHAPES.map((d, i) => (
            <path key={STEPS[i].id} className={`srichakra-ring${i === selected ? ' is-on' : ''}${i < selected ? ' is-past' : ''}`} d={d} />
          ))}
          <circle className="srichakra-line" r={148} />
          <circle className="srichakra-line" r={144} />
          <circle className="srichakra-line" r={121} />
          <circle className="srichakra-line" r={100} />
          <path className="srichakra-line" d={NINE} />
          {last && <circle className="srichakra-glow" r={13} />}
          <circle className={`srichakra-bindu${last ? ' is-on' : ''}`} r={last ? 5 : 2.5} />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'आवरण निवडा' : 'Choose an enclosure'}>
            {STEPS.map((s, i) => (
              <button key={s.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel srichakra-panel" aria-live="polite">
            <p className="murti-term deva-only" lang="sa">{now.deva}</p>
            <h3>{now.title[lang]}</h3>
            <p className="srichakra-text">{now.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setSelected(last ? 0 : selected + 1)}>{last ? (mr ? 'पुन्हा बाहेर या' : 'Come out again') : (mr ? 'एक पाऊल आत' : 'One step in')}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? '१४ + १० + १० + ८ + १ = ४३ त्रिकोण. आकृती गणिताने नेमकी काढली आहे. ती पूजेसाठी नाही, समजून घेण्यासाठी आहे.'
          : '14 + 10 + 10 + 8 + 1 = 43 triangles. The figure has been calculated so that all the crossings meet. It is meant for understanding, not for worship.'}
      </figcaption>
    </figure>
  );
}
