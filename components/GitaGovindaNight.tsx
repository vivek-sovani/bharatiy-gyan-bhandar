'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };
type Voice = 'friend' | 'radha' | 'krishna';

const VOICES: Record<Voice, Text> = {
  friend: { en: 'Rādhā’s friend', mr: 'राधेची सखी' },
  radha: { en: 'Rādhā', mr: 'राधा' },
  krishna: { en: 'Kṛṣṇa', mr: 'कृष्ण' },
};

// gap: how far apart the two are in this canto, from 0 to 10. Our own reading, not a figure in the poem.
const CANTOS: { gap: number; voice: Voice; name: Text; song: string; text: Text }[] = [
  { gap: 5, voice: 'friend', name: { en: 'Spring', mr: 'वसंत' }, song: 'ललितलवङ्गलतापरिशीलनकोमलमलयसमीरे', text: { en: 'A soft breeze comes through the clove vines. “Look,” says the friend, “he is dancing over there, with all the others.”', mr: 'लवंगाच्या वेलींना स्पर्शून मंद वारा येतो. सखी म्हणते, “बघ, तो तिकडे नाचतोय. सगळ्यांबरोबर.”' } },
  { gap: 6.5, voice: 'radha', name: { en: 'She remembers', mr: 'तिला आठवते' }, song: 'रासे हरिमिह विहितविलासम्', text: { en: 'Hurt, she goes away by herself. But her mind will not listen. It goes back to his flute and his smile.', mr: 'दुखावलेली राधा एकटीच दूर जाते. पण मन ऐकत नाही. ते पुन्हा त्याच्या बासरीकडे आणि हसण्याकडे धावते.' } },
  { gap: 7.5, voice: 'krishna', name: { en: 'He is sorry', mr: 'त्याला पश्चात्ताप' }, song: 'मामियं चलिता विलोक्य वृतं वधूनिचयेन', text: { en: '“She saw me among the others and left, and I, being guilty, did not stop her.” Kṛṣṇa leaves the dance and searches for her.', mr: '“मला इतरांच्या गराड्यात पाहून ती निघून गेली. चूक माझीच, म्हणून मी तिला अडवलेही नाही.” कृष्ण रास सोडून तिला शोधू लागतो.' } },
  { gap: 7, voice: 'friend', name: { en: 'News of her', mr: 'तिची खबर' }, song: 'सा विरहे तव दीना', text: { en: 'The friend finds him and tells him how Rādhā is. Even cool sandal paste and moonlight burn her now.', mr: 'सखी त्याला गाठते आणि राधेची अवस्था सांगते. थंड चंदन आणि चांदणेही तिला आता पोळते आहे.' } },
  { gap: 6, voice: 'friend', name: { en: 'He waits', mr: 'तो वाट पाहतो' }, song: 'धीरसमीरे यमुनातीरे वसति वने वनमाली', text: { en: '“He waits on the bank of the Yamunā, where the breeze is slow. A leaf falls, and he thinks it is you. Go to him.”', mr: '“यमुनेच्या काठी, मंद वाऱ्यात तो बसला आहे. पान पडले तरी त्याला वाटते, तूच आलीस. जा त्याच्याकडे.”' } },
  { gap: 7, voice: 'friend', name: { en: 'Too weak to walk', mr: 'पाऊल उचलत नाही' }, song: 'नाथ हरे सीदति राधा वासगृहे', text: { en: 'But Rādhā has no strength left to go. The friend runs back once more. “Lord, she is sinking in her bower.”', mr: 'पण राधेत चालायचे त्राण नाही. सखी पुन्हा धावत त्याच्याकडे जाते. “नाथा, ती कुंजात झुरते आहे.”' } },
  { gap: 9, voice: 'radha', name: { en: 'The moon rises', mr: 'चंद्र उगवतो' }, song: 'यामि हे कमिह शरणं सखीजनवचनवञ्चिता', text: { en: 'The moon is up and he has not come. “My friend’s words have deceived me. Where can I go?” She imagines him with another.', mr: 'चंद्र वर आला, तरी तो नाही. “सखीच्या शब्दांवर विसंबून मी फसले. आता कुठे जाऊ?” तो दुसरीबरोबर असेल, असे तिला वाटत राहते.' } },
  { gap: 10, voice: 'radha', name: { en: 'Go away!', mr: 'जा, चालता हो!' }, song: 'याहि माधव याहि केशव मा वद कैतववादम्', text: { en: 'He comes at dawn, with eyes red from a night awake. “Go, Mādhava! Go, Keśava! Don’t tell me your lies.”', mr: 'तो पहाटे येतो. जागरणाने डोळे लाल झालेले. “जा माधवा, जा केशवा! तुझी खोटी बोलणी मला सांगू नकोस.”' } },
  { gap: 8, voice: 'friend', name: { en: 'The friend scolds', mr: 'सखी रागावते' }, song: 'माधवे मा कुरु मानिनि मानमये', text: { en: '“He came to you himself. What more do you want? Proud girl, don’t hold on to your pride with him.”', mr: '“तो स्वतःहून आला, आणखी काय हवे तुला? मानिनी, माधवाशी असा रुसवा धरू नकोस.”' } },
  { gap: 4.5, voice: 'krishna', name: { en: 'He pleads', mr: 'तो विनवतो' }, song: 'प्रिये चारुशीले मुञ्च मयि मानमनिदानम्', text: { en: 'In the evening he comes again, gently. “Say just one word, and the darkness of my fear will go.” He asks her to set her foot upon his head.', mr: 'संध्याकाळी तो पुन्हा येतो, हळुवारपणे. “एक शब्द तरी बोल, म्हणजे माझ्या भीतीचा अंधार जाईल.” तुझे पाऊल माझ्या मस्तकावर ठेव, असे तो विनवतो.' } },
  { gap: 2.2, voice: 'friend', name: { en: 'She goes', mr: 'ती निघते' }, song: 'मुग्धे मधुमथनमनुगतमनुसर राधिके', text: { en: '“He has come round to you, so go to him.” Her anklets ring in the dark. At the door of the bower she stops, shy and glad.', mr: '“तो तुला शरण आला आहे. जा त्याच्याकडे.” अंधारात पैंजण वाजतात. कुंजाच्या दाराशी ती थांबते, लाजलेली आणि आनंदलेली.' } },
  { gap: 0.6, voice: 'radha', name: { en: 'Together', mr: 'भेट' }, song: 'कुरु यदुनन्दन चन्दनशिशिरतरेण', text: { en: 'At the end it is she who gives the orders. Paint the pattern on me again, put flowers in my hair, fasten my anklets. And the lord of the worlds does as he is told.', mr: 'शेवटी आज्ञा देते ती राधा. माझी नक्षी पुन्हा रेखाट, केसांत फुले माळ, पैंजण बांध. आणि जगाचा स्वामी ते सगळे मुकाट्याने करतो.' } },
];

const px = (i: number) => 29 + i * 27.5;
const upper = (i: number) => 120 - CANTOS[i].gap * 8.4;
const lower = (i: number) => 120 + CANTOS[i].gap * 8.4;

function strand(y: (i: number) => number) {
  return CANTOS.map((_, i) => {
    if (i === 0) return `M${px(0)} ${y(0).toFixed(1)}`;
    const mid = (px(i - 1) + px(i)) / 2;
    return `C${mid} ${y(i - 1).toFixed(1)} ${mid} ${y(i).toFixed(1)} ${px(i)} ${y(i).toFixed(1)}`;
  }).join(' ');
}

export default function GitaGovindaNight() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const canto = CANTOS[selected];
  const digits = (n: number) => (mr ? String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(n));

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg govinda-svg" viewBox="0 0 360 250" aria-hidden="true">
          <line x1={px(selected)} x2={px(selected)} y1={upper(selected)} y2={lower(selected)} className="govinda-gap" />
          <path d={strand(upper)} className="govinda-krishna" />
          <path d={strand(lower)} className="govinda-radha" />
          <text x={px(0)} y={52} className="govinda-krishna-name">{VOICES.krishna[lang]}</text>
          <text x={px(0)} y={200} className="govinda-radha-name">{VOICES.radha[lang]}</text>
          {CANTOS.map((c, i) => (
            <g key={c.song} className={`wheel-season${i === selected ? ' is-on' : ''}`} onClick={() => setSelected(i)}>
              <rect x={px(i) - 13} y={20} width={26} height={225} fill="transparent" />
              <circle cx={px(i)} cy={upper(i)} r={i === selected ? 8 : 4} className="govinda-dot-krishna" />
              <circle cx={px(i)} cy={lower(i)} r={i === selected ? 8 : 4} className="govinda-dot-radha" />
              <text x={px(i)} y={240} textAnchor="middle" className="govinda-number">{digits(i + 1)}</text>
            </g>
          ))}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'सर्ग निवडा' : 'Choose a canto'}>
            {CANTOS.map((c, i) => (
              <button key={c.song} type="button" className="lotus-key wheel-key" aria-label={`${mr ? 'सर्ग' : 'Canto'} ${digits(i + 1)}: ${c.name[lang]}`} aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {digits(i + 1)}
              </button>
            ))}
          </div>
          <div className="wheel-panel govinda-panel" aria-live="polite">
            <h3>{canto.name[lang]}</h3>
            <p className="govinda-voice">{mr ? 'गाणारा आवाज: ' : 'Singing: '}{VOICES[canto.voice][lang]}</p>
            <p className="govinda-song" lang="sa">{canto.song}</p>
            <p className="govinda-text">{canto.text[lang]}</p>
          </div>
          {selected < 11 && <button type="button" className="cipher-back" onClick={() => setSelected(selected + 1)}>{mr ? 'पुढचा सर्ग' : 'Next canto'}</button>}
        </div>
      </div>
      <figcaption>
        {mr
          ? 'गीतगोविंदाचे बारा सर्ग. दोन रेषांमधले अंतर म्हणजे त्या दोघांमधला दुरावा; तो आम्ही कथेवरून काढला आहे. प्रत्येक सर्गातल्या एका गीताची ओळ मूळ संस्कृतात, आणि प्रसंग आमच्या शब्दांत.'
          : 'The twelve cantos of the Gīta-govinda. The space between the lines shows how far apart the two are, as we read the story. Each canto has a line from one of its songs in Sanskrit, and the scene in our own words.'}
      </figcaption>
    </figure>
  );
}
