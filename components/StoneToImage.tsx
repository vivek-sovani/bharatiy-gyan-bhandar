'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const STAGES: { name: Text; term: string; title: Text; text: Text }[] = [
  { name: { en: 'The stone', mr: 'दगड' }, term: 'शिलापरीक्षा', title: { en: 'Tap it and listen', mr: 'वाजवून पाहा' }, text: { en: 'The sculptor walks the hills and strikes one rock after another. A good stone rings like a bell. Before cutting it he asks pardon of the trees, birds and spirits that live there.', mr: 'शिल्पी डोंगरात फिरतो आणि एकेक दगड वाजवून पाहतो. चांगला दगड घंटेसारखा निनादतो. तो फोडण्याआधी तिथल्या झाडांची, पाखरांची आणि भूतमात्रांची क्षमा मागायची.' } },
  { name: { en: 'Carving', mr: 'घडण' }, term: 'तालमान', title: { en: 'Every finger is measured', mr: 'बोटाबोटाचे माप ठरलेले' }, text: { en: 'The face is the unit. The whole body is so many faces high, and the width of a finger gives the smaller measures. The weapons, the posture and the number of arms are all laid down. The eyes are left blank.', mr: 'चेहरा हेच एकक. संपूर्ण देह किती चेहरे उंच असावा, हे ठरलेले असते. लहान मापे बोटाच्या रुंदीने मोजायची. हातात काय असावे, उभे कसे राहावे, हात किती, सगळे ग्रंथात दिलेले आहे. डोळे मात्र कोरे ठेवतात.' } },
  { name: { en: 'Water', mr: 'पाण्यात' }, term: 'जलाधिवास', title: { en: 'The image lies in water', mr: 'मूर्ती पाण्यात निजते' }, text: { en: 'The finished image is laid in water, often for several days. Then it is laid in grain. It is a rest after the hammer blows. It also shows hidden cracks while there is still time.', mr: 'तयार झालेली मूर्ती पाण्यात ठेवतात, अनेकदा काही दिवस. मग धान्यात ठेवतात. घणाचे घाव सोसल्यानंतरची ही विश्रांती! एखादी लपलेली भेग असेल, तर तीही वेळेवर दिसते.' } },
  { name: { en: 'The eyes', mr: 'डोळे' }, term: 'नेत्रोन्मीलन', title: { en: 'The first look', mr: 'पहिली नजर' }, text: { en: 'With a golden needle the sculptor opens the eyes. Nobody stands in front, for the first look is too strong. A mirror is held up instead. With this the sculptor’s work is over.', mr: 'शिल्पी सोन्याच्या सुईने डोळे उघडतो. समोर कोणी उभे राहत नाही, कारण ती पहिली नजर फार प्रखर मानतात. समोर आरसा धरतात. इथे शिल्प्याचे काम संपते.' } },
  { name: { en: 'Breath', mr: 'प्राण' }, term: 'प्राणप्रतिष्ठा', title: { en: 'Please come and stay', mr: 'या, इथे राहा' }, text: { en: 'The priest first places mantras on his own body, then on the image, limb by limb. He asks the deity to come and live in it. Until now it was a statue. From here on it is somebody.', mr: 'पुजारी आधी स्वतःच्या अंगावर मंत्रांचा न्यास करतात, मग मूर्तीच्या एकेका अवयवावर. देवाला इथे येऊन राहायची विनंती करतात. आतापर्यंत ती एक वस्तू होती. आता तिथे ‘कोणीतरी’ आहे.' } },
  { name: { en: 'Water pots', mr: 'कुंभ' }, term: 'कुम्भाभिषेक', title: { en: 'From the pot to the peak', mr: 'कुंभातून कळसावर' }, text: { en: 'For days water pots have stood beside the fire altars while mantras were recited. Now they are carried up to the tower and poured over the pinnacle, and over the image. In the south this is repeated every twelve years or so.', mr: 'कित्येक दिवस पाण्याने भरलेले कुंभ होमकुंडांजवळ मांडलेले असतात, आणि मंत्रपठण चालू असते. आता ते वर नेऊन कळसावर आणि मूर्तीवर ओततात. दक्षिणेत साधारण दर बारा वर्षांनी हे पुन्हा करतात.' } },
  { name: { en: 'Each day', mr: 'रोज' }, term: 'नित्यपूजा', title: { en: 'A guest who never leaves', mr: 'कधीच न जाणारा पाहुणा' }, text: { en: 'Wake him with music, bathe him, dress him, serve food, light the lamps and put him to bed. The Āgamas lay down the hours. Everything is done as you would do it for a king, or for a child.', mr: 'भूपाळी म्हणून उठवायचे, अंघोळ घालायची, कपडे नेसवायचे, जेवू घालायचे, दिवे लावायचे आणि शेजारती करून झोपवायचे. कोणत्या वेळी काय करायचे, हे आगमांत सांगितले आहे. राजासाठी करावे तसे, किंवा घरच्या बाळासाठी.' } },
  { name: { en: 'Going out', mr: 'मिरवणूक' }, term: 'उत्सव', title: { en: 'When people cannot come in', mr: 'ज्यांना आत येता येत नाही, त्यांच्यासाठी' }, text: { en: 'The stone image does not move. So a second one, of metal, goes out on a chariot. On that day everybody can see the god, the sick, the old, and those who for centuries were not let in.', mr: 'दगडी मूर्ती जागची हलत नाही. म्हणून धातूची दुसरी मूर्ती रथातून बाहेर निघते. त्या दिवशी देव सगळ्यांना भेटतो. आजारी, म्हातारे, आणि ज्यांना शतकानुशतके आत येऊ दिले नाही, तेही.' } },
];

const BODY = 'M180 40 L190 58 H198 L195 70 C201 76 201 92 194 100 L192 108 C212 112 220 122 222 142 L226 176 C226 184 216 184 214 176 L208 146 L206 172 C212 190 210 214 206 244 H184 L180 200 L176 244 H154 C150 214 148 190 154 172 L152 146 L146 176 C144 184 134 184 134 176 L138 142 C140 122 148 112 168 108 L166 100 C159 92 159 76 165 70 L162 58 H170 Z';

export default function StoneToImage() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [step, setStep] = useState(0);
  const now = STAGES[step];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg murti-svg" viewBox="0 0 360 300" aria-hidden="true">
          {step === 0 && (
            <g>
              <path className="murti-rock" d="M108 256 L96 176 L122 96 L176 52 L238 82 L266 158 L254 256 Z" />
              <path className="murti-crack" d="M122 96 L160 130 L150 180 M238 82 L214 128 M266 158 L226 180 L232 256" />
              <path className="murti-ring" d="M276 82 C290 98 290 120 278 136 M292 70 C312 94 312 126 294 148" />
            </g>
          )}
          {step === 1 && <path className="murti-rock murti-shell" d="M108 256 L96 176 L122 96 L176 28 L238 82 L266 158 L254 256 Z" />}
          {step >= 4 && step !== 5 && <path className="murti-glow" d="M128 256 V120 C128 10 232 10 232 120 V256 Z" />}
          {step > 0 && (
            <g className={step === 7 ? 'murti-metal' : undefined} transform={step === 7 ? 'translate(54 36) scale(0.7)' : undefined}>
              <path className="murti-body" d={BODY} />
              <path className="murti-line" d="M166 114 C172 124 188 124 194 114 M156 172 H204 M162 58 H198" />
              {step >= 3 && <path className="murti-eyes" d="M168 82 Q173 77 178 82 Q173 87 168 82 Z M182 82 Q187 77 192 82 Q187 87 182 82 Z" />}
              {step >= 6 && <path className="murti-garland" d="M160 112 C154 150 168 190 180 194 C192 190 206 150 200 112" />}
            </g>
          )}
          {step > 0 && step < 7 && <path className="murti-seat" d="M140 244 H220 L230 262 H130 Z" />}
          {step === 1 && <path className="murti-tool" d="M250 126 L224 138 M250 126 L262 120 M258 104 L282 116 L276 128 L252 116 Z M279 122 L304 136" />}
          {step === 2 && <path className="murti-water" d="M56 92 Q72 82 88 92 T120 92 T152 92 T184 92 T216 92 T248 92 T280 92 T304 92 V268 H56 Z" />}
          {step === 3 && <g><path className="murti-needle" d="M196 82 L262 64" /><ellipse className="murti-mirror" cx={74} cy={104} rx={24} ry={32} /><path className="murti-tool" d="M74 136 V176" /></g>}
          {step === 5 && (
            <g>
              <path className="murti-pot" d="M196 12 C214 0 238 10 236 30 C234 48 206 50 198 34 Z M198 14 L186 20 L192 32" />
              <path className="murti-fall" d="M186 28 C180 32 180 36 180 42 M172 46 C156 70 144 100 132 130 M188 46 C204 70 216 100 228 130 M180 46 V60" />
            </g>
          )}
          {step === 6 && <path className="murti-lamp" d="M74 256 V196 M58 256 H90 M56 190 C58 204 90 204 92 190 Z M74 188 C64 176 74 170 74 160 C74 170 84 176 74 188 Z M286 256 V196 M270 256 H302 M268 190 C270 204 302 204 304 190 Z M286 188 C276 176 286 170 286 160 C286 170 296 176 286 188 Z" />}
          {step === 7 && (
            <g>
              <path className="murti-cart" d="M112 208 H248 L262 246 H98 Z M116 208 V62 M244 208 V62 M104 62 H256 L180 14 Z M44 262 L98 232" />
              <g className="murti-cartwheel"><circle cx={136} cy={254} r={20} /><circle cx={224} cy={254} r={20} /><path d="M136 234 V274 M116 254 H156 M224 234 V274 M204 254 H244" /></g>
            </g>
          )}
          <path className="begam-ground" d="M30 275 H330" />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'टप्पा निवडा' : 'Choose a stage'}>
            {STAGES.map((s, i) => (
              <button key={s.term} type="button" className="lotus-key wheel-key" aria-pressed={i === step} onClick={() => setStep(i)}>{s.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel murti-panel" aria-live="polite">
            <p className="murti-term deva-only" lang="sa">{now.term}</p>
            <h3>{now.title[lang]}</h3>
            <p className="murti-text">{now.text[lang]}</p>
          </div>
          {step < STAGES.length - 1 && <button type="button" className="cipher-back" onClick={() => setStep(step + 1)}>{mr ? 'पुढचा टप्पा' : 'Next stage'}</button>}
        </div>
      </div>
      <figcaption>
        {mr
          ? 'क्रम आणि तपशील ग्रंथानुसार, प्रदेशानुसार बदलतात. इथे सर्वसाधारण क्रम सोपा करून दाखवला आहे.'
          : 'The order and details differ from text to text and from region to region. This is a simplified outline.'}
      </figcaption>
    </figure>
  );
}
