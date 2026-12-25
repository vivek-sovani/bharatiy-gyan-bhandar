'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const GLANCES: { id: string; name: Text; rasa: string; up: number; low: number; dx: number; dy: number; inner: number; peak: number; r: number; hot?: boolean; title: Text; text: Text }[] = [
  { id: 'shiva', name: { en: 'Śiva', mr: 'शिव' }, rasa: 'शृङ्गार', up: 34, low: 26, dx: 12, dy: 4, inner: 60, peak: 36, r: 15, title: { en: 'Moist with love', mr: 'प्रेमाने ओलावलेली' }, text: { en: 'For him the eyes are soft and a little lowered, and look from the side.', mr: 'त्याच्यासाठी नजर मऊ होते, किंचित झुकते, आणि तिरकी पाहते.' } },
  { id: 'others', name: { en: 'Other men', mr: 'इतर पुरुष' }, rasa: 'बीभत्स', up: 20, low: 18, dx: -16, dy: 2, inner: 66, peak: 50, r: 13, title: { en: 'Turned away', mr: 'वळलेली' }, text: { en: 'Nobody else interests her in that way. The eyes narrow and turn aside.', mr: 'त्या दृष्टीने तिला दुसऱ्या कोणातच रस नाही. डोळे बारीक होतात आणि बाजूला वळतात.' } },
  { id: 'ganga', name: { en: 'Gaṅgā', mr: 'गंगा' }, rasa: 'रौद्र', up: 40, low: 34, dx: 0, dy: -6, inner: 76, peak: 34, r: 12, hot: true, title: { en: 'Cross', mr: 'रागावलेली' }, text: { en: 'The river sits up there in her husband’s hair. The poet dares to say it: the Mother of the world is jealous!', mr: 'ही नदी नवऱ्याच्या जटांत जाऊन बसली आहे! आणि कवी बिनधास्त सांगतो: जगाची आई चक्क रुसली आहे.' } },
  { id: 'deeds', name: { en: 'Śiva’s deeds', mr: 'शिवाचे पराक्रम' }, rasa: 'अद्भुत', up: 56, low: 44, dx: 0, dy: 0, inner: 44, peak: 14, r: 15, title: { en: 'Wide with wonder', mr: 'आश्चर्याने विस्फारलेली' }, text: { en: 'She has heard the stories a thousand times, and still her eyes open wide.', mr: 'शिवाच्या गोष्टी तिने हजार वेळा ऐकल्या आहेत, तरी डोळे मोठे होतातच.' } },
  { id: 'snakes', name: { en: 'His snakes', mr: 'त्याचे साप' }, rasa: 'भयानक', up: 54, low: 36, dx: 18, dy: -2, inner: 40, peak: 30, r: 9, title: { en: 'Startled', mr: 'दचकलेली' }, text: { en: 'The ornaments on Śiva’s neck are alive. One of them moves, and she starts.', mr: 'शिवाच्या गळ्यातले दागिने जिवंत आहेत. त्यांतला एक हलतो, आणि ती दचकते.' } },
  { id: 'lotus', name: { en: 'The lotus', mr: 'कमळ' }, rasa: 'वीर', up: 46, low: 32, dx: 0, dy: -2, inner: 56, peak: 22, r: 16, title: { en: 'Victorious', mr: 'जिंकलेली' }, text: { en: 'Eyes are always being compared to the lotus. Hers have won that contest.', mr: 'डोळ्यांना नेहमी कमळाची उपमा देतात. तिच्या डोळ्यांनी ती स्पर्धा केव्हाच जिंकली आहे.' } },
  { id: 'friends', name: { en: 'Her friends', mr: 'मैत्रिणी' }, rasa: 'हास्य', up: 34, low: 8, dx: 0, dy: -4, inner: 48, peak: 26, r: 14, title: { en: 'Laughing', mr: 'हसरी' }, text: { en: 'With them there is no need of words. The lower lids rise, as they do in a real smile.', mr: 'त्यांच्याशी शब्दांचीही गरज नाही. खरे हसू आले की खालची पापणी वर येते, तशी इथेही येते.' } },
  { id: 'me', name: { en: 'Me', mr: 'मी' }, rasa: 'करुणा', up: 42, low: 34, dx: 0, dy: 6, inner: 42, peak: 34, r: 16, title: { en: 'Full of kindness', mr: 'करुणेने भरलेली' }, text: { en: 'And last of all comes the poet: “On me, Mother, your glance is kind.” The whole verse has been walking towards this line.', mr: 'आणि सगळ्यांत शेवटी कवी स्वतः: “आई, माझ्यावर तुझी नजर दयेची आहे.” सगळा श्लोक या ओळीसाठीच रचला आहे, असे वाटते.' } },
];

export default function EightGlances() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const g = GLANCES[selected];
  const eye = (cx: number) => `M${cx - 52} 120 Q${cx} ${120 - g.up * 1.5} ${cx + 52} 120 Q${cx} ${120 + g.low} ${cx - 52} 120 Z`;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg drishti-svg" viewBox="0 0 360 200" aria-hidden="true">
          <defs>
            <clipPath id="drishti-left"><path d={eye(104)} /></clipPath>
            <clipPath id="drishti-right"><path d={eye(256)} /></clipPath>
          </defs>
          {[104, 256].map((cx, i) => (
            <g key={cx}>
              <path className={`drishti-white${g.hot ? ' is-hot' : ''}`} d={eye(cx)} />
              <g clipPath={`url(#drishti-${i ? 'right' : 'left'})`}>
                <circle className="drishti-iris" cx={cx + g.dx} cy={114 + g.dy} r={g.r + 5} />
                <circle className="drishti-pupil" cx={cx + g.dx} cy={114 + g.dy} r={g.r * 0.6} />
                <circle className="drishti-spark" cx={cx + g.dx - 5} cy={108 + g.dy} r={3} />
              </g>
              <path className="drishti-lid" d={`M${cx - 52} 120 Q${cx} ${120 - g.up * 1.5} ${cx + 52} 120 L${i ? cx + 68 : cx + 52} ${i ? 112 : 120} M${i ? cx + 52 : cx - 52} 120 L${i ? cx + 68 : cx - 68} 112`} />
              <path className="drishti-lash" d={`M${cx - 52} 120 Q${cx} ${120 + g.low} ${cx + 52} 120`} />
              <path className="drishti-brow" d={i ? `M${cx - 54} ${g.inner} Q${cx} ${g.peak - 6} ${cx + 66} 66` : `M${cx + 54} ${g.inner} Q${cx} ${g.peak - 6} ${cx - 66} 66`} />
            </g>
          ))}
          <circle className="drishti-bindi" cx={180} cy={40} r={8} />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'ती कोणाकडे पाहते आहे?' : 'Whom is she looking at?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'कोणाकडे ते निवडा' : 'Choose whom she looks at'}>
            {GLANCES.map((x, i) => (
              <button key={x.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{x.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel drishti-panel" aria-live="polite">
            <p className="murti-term deva-only" lang="sa">{g.rasa}</p>
            <h3>{g.title[lang]}</h3>
            <p className="drishti-text">{g.text[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'सौंदर्यलहरी, श्लोक ५१. रसांची नावे टीकाकारांनी जोडलेली, आणि डोळे आम्ही काढलेले.'
          : 'Saundarya-laharī, verse 51. The names of the rasas follow the way commentators read the verse. The drawing is ours.'}
      </figcaption>
    </figure>
  );
}
