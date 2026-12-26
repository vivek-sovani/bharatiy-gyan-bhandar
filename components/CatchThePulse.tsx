'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const MOMENTS: { id: string; name: Text; deva: string; wave: string; dot: [number, number]; title: Text; text: Text }[] = [
  { id: 'anger', name: { en: 'Furious', mr: 'संतापलेले' }, deva: 'अतिक्रुद्धः', wave: 'M10 200 C40 200 50 196 70 200 C90 204 100 190 116 196 L136 130 L148 236 L162 96 L176 244 L190 150 L202 206 C230 200 250 204 270 200 S330 200 350 200', dot: [162, 96], title: { en: 'Before the first word', mr: 'पहिला शब्द फुटण्याआधी' }, text: { en: 'Somebody insults you. Before you find an answer there is a blaze without any words. Do not follow it out to the other person. Look at the blaze itself.', mr: 'कोणी तुमचा अपमान केला. उत्तर सुचण्याआधी नुसती आग असते, शब्दांशिवाय. त्या भरात त्या माणसावर धावून जाऊ नका. त्या आगीकडेच पाहा.' } },
  { id: 'joy', name: { en: 'Overjoyed', mr: 'हर्षभरित' }, deva: 'प्रहृष्टः', wave: 'M10 200 C50 200 60 180 90 172 C130 160 136 118 176 104 C216 90 222 140 252 150 C290 162 300 190 350 192', dot: [176, 104], title: { en: 'When the good news comes', mr: 'आनंदाची बातमी आली तेव्हा' }, text: { en: 'The result is out and you have passed! For a second there is no “I passed”, only joy. The thought comes afterwards. Catch the second before it.', mr: 'निकाल लागला, आणि पास! एक क्षणभर ‘मी पास झालो’ हेही नसते, नुसता आनंद असतो. विचार नंतर येतो. त्याच्या आधीचा तो क्षण पकडा.' } },
  { id: 'doubt', name: { en: 'At a loss', mr: 'गोंधळलेले' }, deva: 'किं करोमि', wave: 'M10 200 C40 170 60 230 90 196 C106 178 118 184 128 184 H226 C240 184 252 172 270 196 C300 230 320 176 350 200', dot: [177, 184], title: { en: '“What shall I do now?”', mr: '“आता काय करू?”' }, text: { en: 'The bus has gone, the phone is dead, and the mind stands still like a cow at a crossroads. We hate this blank. The verse says: that is a door.', mr: 'बस गेली, फोन बंद पडला, आणि मन चौकातल्या गाईसारखे थबकले. ही रिकामी अवस्था आपल्याला नकोशी वाटते. श्लोक म्हणतो: आत जाण्याचे दार तेच आहे.' } },
  { id: 'flight', name: { en: 'Running', mr: 'धावणारे' }, deva: 'धावन्', wave: 'M10 200 L26 160 L42 232 L58 156 L74 236 L90 152 L106 238 L122 150 L138 240 L154 148 L170 240 L186 148 L202 240 L218 150 L234 238 L250 154 L266 236 L282 158 L298 232 L314 162 L330 226 L350 196', dot: [186, 148], title: { en: 'With a dog behind you', mr: 'मागे कुत्रा लागला तेव्हा' }, text: { en: 'You run. Nobody inside is thinking “I am running”. Legs, breath and fear are one movement. Even in the middle of flight there is a point that is wide awake.', mr: 'तुम्ही धावता. ‘मी धावतो आहे’ असा विचार करणारे आत कोणीच नसते. पाय, श्वास आणि भीती, सगळे एकच. त्या धावपळीतही एक बिंदू लख्ख जागा असतो.' } },
  { id: 'gap', name: { en: 'Between two thoughts', mr: 'दोन विचारांमध्ये' }, deva: 'उन्मेषः', wave: 'M10 200 C30 200 40 140 70 140 C100 140 106 200 128 200 H226 C248 200 254 140 284 140 C314 140 326 200 350 200', dot: [177, 200], title: { en: 'Nothing special', mr: 'खास असे काहीच नाही' }, text: { en: 'No drama is needed. One thought has ended and the next has not begun. From where will it rise? Watch that place. The text calls it unmeṣa, the opening of the eye.', mr: 'काही मोठे घडायला हवे असे नाही. एक विचार संपला, दुसरा अजून आलेला नाही. तो येणार कुठून? त्या जागेवर नजर ठेवा. ग्रंथ तिला म्हणतो उन्मेष, डोळा उघडणे.' } },
];

export default function CatchThePulse() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const [caught, setCaught] = useState(false);
  const now = MOMENTS[selected];
  const choose = (i: number) => { setSelected(i); setCaught(false); };

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg spand-svg" viewBox="0 0 360 280" aria-hidden="true">
          <path className="spand-eye" d={caught ? 'M130 42 C152 12 208 12 230 42 C208 72 152 72 130 42 Z' : 'M130 42 C152 58 208 58 230 42 M146 53 L142 61 M164 57 L162 66 M196 57 L198 66 M214 53 L218 61'} />
          {caught && <><circle className="spand-iris" cx={180} cy={42} r={14} /><circle className="spand-pupil" cx={180} cy={42} r={6} /></>}
          <path className={`spand-wave${caught ? ' is-quiet' : ''}`} d={now.wave} />
          {caught && <path className="spand-ray" d={`M180 66 L${now.dot[0]} ${now.dot[1] - 14}`} />}
          {caught && <circle className="spand-halo" cx={now.dot[0]} cy={now.dot[1]} r={18} />}
          <circle className="spand-dot" cx={now.dot[0]} cy={now.dot[1]} r={caught ? 8 : 4} />
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'क्षण निवडा' : 'Choose a moment'}>
            {MOMENTS.map((m, i) => (
              <button key={m.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => choose(i)}>{m.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel spand-panel" aria-live="polite">
            <p className="murti-term deva-only" lang="sa">{now.deva}</p>
            <h3>{now.title[lang]}</h3>
            <p className="spand-text">{now.text[lang]}</p>
          </div>
          <button type="button" className="cipher-back" onClick={() => setCaught(!caught)}>{caught ? (mr ? 'डोळा मिटा' : 'Close the eye') : (mr ? 'डोळा उघडा' : 'Open the eye')}</button>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पहिले चार क्षण स्पन्दकारिका १.२२ मधले, पाचवा ३.९ मधला. उदाहरणे आजची, आमची.'
          : 'The first four moments are named in Spanda-kārikā 1.22, and the fifth in 3.9. The everyday examples are our own.'}
      </figcaption>
    </figure>
  );
}
