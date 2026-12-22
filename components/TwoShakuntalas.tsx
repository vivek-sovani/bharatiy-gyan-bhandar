'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const ink = { fill: 'none', stroke: 'var(--maroon)', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const BEE = (
  <>
    <path d="M60 230 C76 180 58 150 82 116 C100 90 90 64 108 38 M82 116 C60 112 48 100 44 82 C64 84 78 96 82 116 M76 160 C98 154 112 140 114 122 C94 126 80 140 76 160 M98 72 C116 70 128 60 132 46 C114 48 102 58 98 72" {...ink} />
    {[[108, 38], [44, 82], [132, 46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} fill="var(--gold)" fillOpacity={0.7} stroke="var(--maroon)" />)}
    <path d="M250 112 C270 84 292 92 274 112 M244 110 C248 82 226 78 236 108" {...ink} />
    <ellipse cx={246} cy={122} rx={23} ry={13} fill="var(--gold)" fillOpacity={0.8} stroke="var(--maroon)" strokeWidth={2.2} />
    <path d="M240 110 V134 M252 110 V134" {...ink} />
    <path d="M216 128 C190 150 170 128 158 108 C150 94 162 82 172 94" {...ink} strokeDasharray="3 7" />
  </>
);

const RING = (
  <>
    <ellipse cx={180} cy={146} rx={64} ry={66} fill="none" stroke="var(--gold)" strokeWidth={15} />
    <ellipse cx={180} cy={146} rx={72} ry={74} {...ink} />
    <ellipse cx={180} cy={146} rx={56} ry={58} {...ink} />
    <path d="M144 72 L158 44 H202 L216 72 L202 92 H158 Z" fill="var(--paper-elev)" stroke="var(--maroon)" strokeWidth={2.2} />
    <text x={180} y={75} textAnchor="middle" className="ring-seal">दुष्यन्त</text>
  </>
);

const CURSE = (
  <>
    <path d="M40 220 H320 M58 220 V132 L104 92 L150 132 V220 M90 220 V166 H118 V220" {...ink} />
    <circle cx={172} cy={168} r={11} fill="var(--gold)" stroke="var(--maroon)" strokeWidth={2} />
    <path d="M172 180 C156 192 152 206 154 220 H198 C198 204 188 190 172 180 M182 172 C190 176 192 184 184 192" {...ink} />
    <circle cx={272} cy={108} r={13} fill="var(--maroon)" />
    <path d="M264 96 C262 82 282 82 280 96 M264 120 C268 142 276 142 280 120 M258 130 L246 220 H300 L286 130 M262 140 L228 122 M302 86 V220" {...ink} />
    <path d="M222 110 L206 122 L216 126 L198 142" {...ink} stroke="var(--gold)" strokeWidth={4} />
  </>
);

const FISH = (
  <>
    <path d="M56 136 C98 76 210 74 268 134 L318 92 C306 124 306 148 318 180 L268 140 C210 200 98 196 56 136 Z" fill="var(--gold)" fillOpacity={0.25} stroke="var(--maroon)" strokeWidth={2.2} />
    <circle cx={94} cy={126} r={5} fill="var(--maroon)" />
    <path d="M124 102 C138 124 138 148 124 170" {...ink} />
    <ellipse cx={186} cy={144} rx={19} ry={20} fill="none" stroke="var(--gold)" strokeWidth={6} />
    <path d="M175 124 L180 112 H192 L197 124 L186 132 Z" fill="var(--paper-elev)" stroke="var(--maroon)" strokeWidth={2} />
    <path d="M30 218 C70 206 100 230 140 218 C180 206 210 230 250 218 C280 210 300 220 330 216" {...ink} strokeOpacity={0.5} />
  </>
);

const CUB = (
  <>
    <path d="M30 220 H330" {...ink} />
    <circle cx={118} cy={84} r={19} fill="var(--gold)" fillOpacity={0.6} stroke="var(--maroon)" strokeWidth={2.2} />
    <path d="M118 65 C114 52 126 50 124 62 M118 103 V164 M118 164 L100 220 M118 164 L138 220 M118 122 L176 144 M118 122 L166 122" {...ink} />
    <circle cx={206} cy={140} r={30} fill="var(--gold)" fillOpacity={0.35} stroke="var(--maroon)" strokeWidth={2.2} />
    <circle cx={184} cy={114} r={9} {...ink} /><circle cx={228} cy={114} r={9} {...ink} />
    <circle cx={196} cy={134} r={3} fill="var(--maroon)" /><circle cx={216} cy={134} r={3} fill="var(--maroon)" />
    <path d="M194 150 C200 162 212 162 218 150 Z M198 151 l2 5 M212 151 l2 5" {...ink} />
    <path d="M234 152 C270 148 288 164 286 220 M196 168 L192 220 M226 220 L228 178 M264 220 V196 M286 176 C312 168 304 142 318 138" {...ink} />
  </>
);

const MOMENTS: { id: string; name: Text; epic: Text; play: Text; art: ReactNode }[] = [
  {
    id: 'meeting', name: { en: 'The meeting', mr: 'पहिली भेट' }, art: BEE,
    epic: { en: 'The king walks into the hermitage and calls out. Śakuntalā receives him alone and tells him herself how she was born.', mr: 'राजा आश्रमात येऊन हाक मारतो. शकुंतला एकटीच त्याचे स्वागत करते, आणि आपल्या जन्माची कथाही स्वतःच सांगते.' },
    play: { en: 'He hides behind a tree and watches three friends watering plants. A bee troubles Śakuntalā, and he has his excuse to step out. Her friends tell her story, while she looks down.', mr: 'तीन मैत्रिणी झाडांना पाणी घालत आहेत, आणि राजा झाडाआडून पाहतो आहे. एक भुंगा शकुंतलेला सतावतो, आणि त्याला पुढे यायला निमित्त मिळते. तिची गोष्ट मैत्रिणी सांगतात; ती मात्र खाली मान घालून उभी असते.' },
  },
  {
    id: 'promise', name: { en: 'The promise', mr: 'वचन' }, art: RING,
    epic: { en: 'She sets a condition before she agrees: “My son shall be king after you.” He gives his word and leaves.', mr: 'होकार देण्याआधी ती अट घालते, ‘माझा मुलगाच तुमच्यानंतर राजा होईल.’ तो शब्द देतो आणि निघून जातो.' },
    play: { en: 'There is no bargaining. He puts his ring on her finger and says that someone will come for her within a few days.', mr: 'इथे अटीबिटी नाहीत. तो आपली अंगठी तिच्या बोटात घालतो आणि म्हणतो, थोड्याच दिवसांत तुला न्यायला माणसे येतील.' },
  },
  {
    id: 'forgetting', name: { en: 'The forgetting', mr: 'विसर' }, art: CURSE,
    epic: { en: 'There is no curse. Years pass, the boy grows up in the forest, and nobody comes for them.', mr: 'शाप वगैरे काही नाही. वर्षे जातात, मुलगा वनातच मोठा होतो, आणि त्यांना न्यायला कोणीही येत नाही.' },
    play: { en: 'Lost in thoughts of him, she does not hear the sage Durvāsas at the door. He curses her: “The one you think of will forget you.” Only a token can bring the memory back.', mr: 'त्याच्याच विचारात हरवलेल्या शकुंतलेला दारात आलेल्या दुर्वास ऋषींची हाक ऐकू येत नाही. ते शाप देतात, ‘ज्याचा विचार करते आहेस तो तुला विसरेल.’ खूण दाखवली, तरच त्याला आठवेल.' },
  },
  {
    id: 'court', name: { en: 'At the court', mr: 'दरबारात' }, art: FISH,
    epic: { en: 'The king knows her very well, and denies her. She answers him in a long, blazing speech about truth, wives and sons.', mr: 'राजा तिला चांगलाच ओळखतो, तरी नाकारतो. ती गप्प बसत नाही. सत्य, पत्नी आणि पुत्र यांवर ती त्याला भर दरबारात खडे बोल सुनावते.' },
    play: { en: 'He truly does not remember. She reaches for the ring, but it has slipped off in the river. Later a fisherman finds it inside a fish, and the king remembers everything, too late.', mr: 'त्याला खरोखरच आठवत नाही. ती अंगठी दाखवायला जाते, तर ती नदीत पडलेली! पुढे एका कोळ्याला ती माशाच्या पोटात सापडते. राजाला सगळे आठवते, पण उशीर झालेला असतो.' },
  },
  {
    id: 'reunion', name: { en: 'The reunion', mr: 'पुनर्भेट' }, art: CUB,
    epic: { en: 'A voice from the sky says that she speaks the truth. The king admits that he knew it all along, but wanted his people to believe it too.', mr: 'आकाशवाणी होते, ‘ती खरे बोलते आहे.’ राजा कबूल करतो, मला ठाऊकच होते, पण लोकांनाही पटायला हवे होते.' },
    play: { en: 'Years later, in a hermitage in the mountains, he sees a small boy prising open a lion cub’s mouth to count its teeth. It is his son. He falls at Śakuntalā’s feet.', mr: 'काही वर्षांनी डोंगरातल्या एका आश्रमात त्याला छोटा मुलगा दिसतो. तो सिंहाच्या छाव्याचे तोंड उघडून दात मोजत असतो! तो त्याचाच मुलगा. राजा शकुंतलेच्या पायांवर डोके ठेवतो.' },
  },
];

export default function TwoShakuntalas() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const moment = MOMENTS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg known-art" viewBox="0 0 360 240" aria-hidden="true">{moment.art}</svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'प्रसंग निवडा' : 'Choose a moment'}>
            {MOMENTS.map((m, i) => (
              <button key={m.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {m.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel twice-panel" aria-live="polite">
            <h3>{mr ? 'महाभारतात' : 'In the Mahābhārata'}</h3>
            <p>{moment.epic[lang]}</p>
            <h3 className="is-play">{mr ? 'कालिदासाच्या नाटकात' : 'In Kālidāsa’s play'}</h3>
            <p className="twice-play">{moment.play[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'महाभारताच्या आदिपर्वातली गोष्ट आणि ‘अभिज्ञानशाकुंतल’ नाटक, दोन्ही आमच्या शब्दांत थोडक्यात. चित्रे नाटकातल्या प्रसंगांची.'
          : 'The story in the Ādi Parva of the Mahābhārata, and the play Abhijñānaśākuntala, both shortened in our own words. The drawings show the play.'}
      </figcaption>
    </figure>
  );
}
