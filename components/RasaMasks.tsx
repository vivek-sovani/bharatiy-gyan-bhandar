'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

// Rasas, lasting emotions, colours and deities as listed in Nāṭyaśāstra 6.
const RASAS: { id: string; name: Text; feeling: Text; color: Text; deity: Text; scene: Text; play: Text; face: { brow: string; eye: string; mouth: string; extra?: string } }[] = [
  {
    id: 'shringara', name: { en: 'Śṛṅgāra', mr: 'शृंगार' }, feeling: { en: 'Love', mr: 'प्रेम' }, color: { en: 'dusky green', mr: 'श्याम' }, deity: { en: 'Viṣṇu', mr: 'विष्णू' },
    scene: { en: 'Śakuntalā has to leave. She says a blade of grass has pricked her foot, and stops to look back at the king.', mr: 'शकुंतलेला निघावे लागते. पण ‘पायात दर्भ रुतला’ असे सांगून ती थांबते, आणि हळूच मागे वळून राजाकडे पाहते.' },
    play: { en: 'Abhijñānaśākuntala, Kālidāsa', mr: 'अभिज्ञानशाकुंतल, कालिदास' },
    face: { brow: 'M56 78 Q72 64 90 76 M110 70 Q128 58 144 72', eye: 'M60 96 Q74 86 90 96 Q74 104 60 96 M112 94 Q126 84 142 94 Q126 102 112 94', mouth: 'M80 138 Q102 156 126 134' },
  },
  {
    id: 'hasya', name: { en: 'Hāsya', mr: 'हास्य' }, feeling: { en: 'Laughter', mr: 'हसू' }, color: { en: 'white', mr: 'पांढरा' }, deity: { en: 'the Pramathas, Śiva’s attendants', mr: 'प्रमथ, म्हणजे शिवाचे गण' },
    scene: { en: 'A burglar has left his measuring tape at home. He uses his sacred thread to measure the hole in the wall, and worries whether it will look artistic.', mr: 'चोर मोजपट्टी घरीच विसरला आहे. मग तो जानव्यानेच भिंतीतले भोक मोजतो, आणि ते देखणे दिसेल ना, याची काळजी करत बसतो.' },
    play: { en: 'Mṛcchakaṭika, Śūdraka', mr: 'मृच्छकटिक, शूद्रक' },
    face: { brow: 'M56 72 Q74 58 90 72 M110 72 Q126 58 144 72', eye: 'M60 96 Q75 82 90 96 M110 96 Q125 82 140 96', mouth: 'M66 126 Q100 134 134 126 Q124 164 100 164 Q76 164 66 126 Z' },
  },
  {
    id: 'karuna', name: { en: 'Karuṇa', mr: 'करुण' }, feeling: { en: 'Grief', mr: 'शोक' }, color: { en: 'dove grey', mr: 'पारव्यासारखा करडा' }, deity: { en: 'Yama', mr: 'यम' },
    scene: { en: 'Rāma remembers the forest where he lost Sītā. At his weeping, says the poet, even the stones cried.', mr: 'जिथे सीता दुरावली त्या अरण्याची रामाला आठवण होते. त्याचे रडणे ऐकून दगडही रडले, असे कवी म्हणतो.' },
    play: { en: 'Uttararāmacarita, Bhavabhūti', mr: 'उत्तररामचरित, भवभूती' },
    face: { brow: 'M56 84 Q72 72 90 66 M110 66 Q128 72 144 84', eye: 'M60 98 Q75 106 90 96 M110 96 Q125 106 140 98', mouth: 'M76 152 Q100 134 124 152', extra: 'M70 110 q-6 12 0 16 q6 -4 0 -16 M132 110 q-6 12 0 16 q6 -4 0 -16' },
  },
  {
    id: 'raudra', name: { en: 'Raudra', mr: 'रौद्र' }, feeling: { en: 'Anger', mr: 'क्रोध' }, color: { en: 'red', mr: 'लाल' }, deity: { en: 'Rudra', mr: 'रुद्र' },
    scene: { en: 'Draupadī was dragged by her hair. Bhīma swears that he will tie it again with hands red from Duryodhana’s blood.', mr: 'द्रौपदीला केस धरून ओढले होते. दुर्योधनाच्या रक्ताने माखलेल्या हातांनीच मी ते पुन्हा बांधीन, अशी भीम प्रतिज्ञा करतो.' },
    play: { en: 'Veṇīsaṃhāra, Bhaṭṭa Nārāyaṇa', mr: 'वेणीसंहार, भट्टनारायण' },
    face: { brow: 'M54 66 L92 84 M146 66 L108 84', eye: 'M60 92 L90 98 Q74 110 60 92 M140 92 L110 98 Q126 110 140 92', mouth: 'M72 148 Q100 128 128 148 L122 156 Q100 142 78 156 Z' },
  },
  {
    id: 'vira', name: { en: 'Vīra', mr: 'वीर' }, feeling: { en: 'Courage', mr: 'उत्साह' }, color: { en: 'golden fair', mr: 'गौर' }, deity: { en: 'Indra', mr: 'महेंद्र' },
    scene: { en: 'Candanadāsa the jeweller is told to give up his friend’s family or die. He chooses to walk to his execution.', mr: 'मित्राच्या कुटुंबाचा पत्ता सांग, नाहीतर मरायला तयार हो, असे चंदनदास या रत्नपारख्याला सांगतात. तो वधस्तंभाकडे चालू लागतो.' },
    play: { en: 'Mudrārākṣasa, Viśākhadatta', mr: 'मुद्राराक्षस, विशाखदत्त' },
    face: { brow: 'M56 76 L90 74 M110 74 L144 76', eye: 'M60 96 Q75 86 90 96 Q75 106 60 96 M110 96 Q125 86 140 96 Q125 106 110 96', mouth: 'M78 142 Q100 148 122 142' },
  },
  {
    id: 'bhayanaka', name: { en: 'Bhayānaka', mr: 'भयानक' }, feeling: { en: 'Fear', mr: 'भीती' }, color: { en: 'black', mr: 'काळा' }, deity: { en: 'Kāla', mr: 'काल' },
    scene: { en: 'A deer flees from the king’s chariot. It keeps turning its neck to look back, and half-chewed grass falls from its open mouth.', mr: 'राजाच्या रथापुढे हरीण जीव घेऊन पळते आहे. मान वळवून पुन्हा पुन्हा मागे पाहते, आणि उघड्या तोंडातून अर्धवट चावलेले गवत गळते.' },
    play: { en: 'Abhijñānaśākuntala, Kālidāsa', mr: 'अभिज्ञानशाकुंतल, कालिदास' },
    face: { brow: 'M56 70 Q74 56 90 62 M110 62 Q126 56 144 70', eye: 'M62 96 a14 15 0 1 0 28 0 a14 15 0 1 0 -28 0 M110 96 a14 15 0 1 0 28 0 a14 15 0 1 0 -28 0', mouth: 'M84 146 a16 13 0 1 0 32 0 a16 13 0 1 0 -32 0' },
  },
  {
    id: 'bibhatsa', name: { en: 'Bībhatsa', mr: 'बीभत्स' }, feeling: { en: 'Disgust', mr: 'किळस' }, color: { en: 'blue', mr: 'निळा' }, deity: { en: 'Mahākāla', mr: 'महाकाल' },
    scene: { en: 'Mādhava walks alone through a cremation ground at night, where ghouls are at their feast.', mr: 'माधव रात्री एकटाच स्मशानातून चालला आहे. तिथे पिशाच्चांची मेजवानी चालू आहे.' },
    play: { en: 'Mālatīmādhava, Bhavabhūti', mr: 'मालतीमाधव, भवभूती' },
    face: { brow: 'M56 80 Q74 76 90 84 M110 78 Q128 64 144 74', eye: 'M62 98 L90 98 M112 96 Q126 90 140 96', mouth: 'M74 146 Q88 136 100 146 Q112 156 128 140' },
  },
  {
    id: 'adbhuta', name: { en: 'Adbhuta', mr: 'अद्भुत' }, feeling: { en: 'Wonder', mr: 'विस्मय' }, color: { en: 'yellow', mr: 'पिवळा' }, deity: { en: 'Brahmā', mr: 'ब्रह्मा' },
    scene: { en: 'The king comes down from heaven in Indra’s chariot. He sees mountains rise, trees appear and rivers widen as the earth rushes up to meet him.', mr: 'राजा इंद्राच्या रथातून स्वर्गातून खाली येतो आहे. डोंगर वर येतात, झाडे दिसू लागतात, नद्या रुंदावतात. जणू पृथ्वीच त्याच्याकडे झेपावते आहे.' },
    play: { en: 'Abhijñānaśākuntala, Kālidāsa', mr: 'अभिज्ञानशाकुंतल, कालिदास' },
    face: { brow: 'M56 66 Q74 48 90 62 M110 62 Q126 48 144 66', eye: 'M62 94 a14 12 0 1 0 28 0 a14 12 0 1 0 -28 0 M110 94 a14 12 0 1 0 28 0 a14 12 0 1 0 -28 0', mouth: 'M82 138 Q100 134 118 138 Q114 160 100 160 Q86 160 82 138 Z' },
  },
];

export default function RasaMasks() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const rasa = RASAS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className={`wheel-svg rasa-mask is-${rasa.id}`} viewBox="0 0 200 210" aria-hidden="true">
          <path d="M40 62 C40 22 70 14 100 14 C130 14 160 22 160 62 C164 112 146 188 100 196 C54 188 36 112 40 62 Z" className="rasa-skin" />
          <path d="M44 48 C62 30 82 34 100 20 C118 34 138 30 156 48" className="rasa-line" />
          <path d="M100 28 l6 9 l-6 9 l-6 -9 Z" className="rasa-mark" />
          <path d={rasa.face.brow} className="rasa-line is-thick" />
          <path d={rasa.face.eye} className="rasa-line" />
          <path d="M100 92 Q94 112 100 118 Q104 119 107 116" className="rasa-line" />
          <path d={rasa.face.mouth} className="rasa-line is-mouth" />
          {rasa.face.extra && <path d={rasa.face.extra} className="rasa-line" />}
        </svg>
        <div className="lotus-side">
          <div className="lotus-keys" role="group" aria-label={mr ? 'रस निवडा' : 'Choose a rasa'}>
            {RASAS.map((r, i) => (
              <button key={r.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {r.name[lang]}
              </button>
            ))}
          </div>
          <div className="wheel-panel rasa-panel" aria-live="polite">
            <h3>{rasa.name[lang]} <span>{rasa.feeling[lang]}</span></h3>
            <p>{rasa.scene[lang]}</p>
            <p className="poem-cite">{rasa.play[lang]}</p>
            <p className="day-behind">
              {mr ? `रंग: ${rasa.color.mr} · देवता: ${rasa.deity.mr}` : `Colour: ${rasa.color.en} · Deity: ${rasa.deity.en}`}
            </p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'आठ रस, त्यांचे रंग आणि देवता नाट्यशास्त्राच्या सहाव्या अध्यायातल्या आहेत. प्रसंग आम्ही नाटकांतून निवडले, आणि मुखवटे आमच्या कल्पनेतले. नववा ‘शांत’ रस पुढे जोडला गेला.'
          : 'The eight rasas, with their colours and deities, come from chapter 6 of the Nāṭyaśāstra. We chose the scenes, and the masks are our own drawing. A ninth rasa, śānta or peace, was added later.'}
      </figcaption>
    </figure>
  );
}
