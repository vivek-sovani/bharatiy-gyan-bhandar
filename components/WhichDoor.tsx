'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

type Text = { en: string; mr: string };

const DOORS: { id: string; icon: string; name: Text; book: Text; text: Text }[] = [
  { id: 'vijnana-bhairava', icon: 'M-16 6 C-6 -10 2 10 12 -4 M-16 -4 C-8 -16 0 2 8 -12', name: { en: 'A breath', mr: 'एक श्वास' }, book: { en: 'Vijñāna-bhairava', mr: 'विज्ञानभैरव' }, text: { en: 'Breathe in, and out. In between there is a short pause. Stay there. This little book has 112 such ways in, among them a sneeze, a sweet song and the sight of an old friend.', mr: 'श्वास घ्या, सोडा. मध्ये एक छोटा विसावा असतो. तिथे थांबा. या छोट्या ग्रंथात आत शिरायच्या अशा ११२ वाटा आहेत. त्यांत शिंक आहे, गोड गाणे आहे, आणि खूप दिवसांनी दिसलेला मित्रही.' } },
  { id: 'spanda', icon: 'M-18 2 H-9 L-4 -14 L4 14 L9 2 H18', name: { en: 'A fright', mr: 'एक दचका' }, book: { en: 'Spanda-kārikā', mr: 'स्पन्दकारिका' }, text: { en: 'You are furious, or running for your life. For a moment all thinking stops. The Spanda verses say: look right there. That bare throb is the ground of your being.', mr: 'तुम्ही प्रचंड रागावला आहात, किंवा जीव मुठीत धरून धावता आहात. क्षणभर सगळे विचार थांबतात. स्पन्दकारिका म्हणते: नेमके तिथेच पाहा. तिथे जे निखळ स्पंदन जाणवते, तेच तुमच्या अस्तित्वाचे मूळ आहे.' } },
  { id: 'shiva-sutra', icon: 'M-12 -12 H12 V12 H-12 Z M-6 -4 H6 M-6 4 H3', name: { en: 'Two words', mr: 'दोन शब्द' }, book: { en: 'Śiva-sūtra', mr: 'शिवसूत्र' }, text: { en: 'If you like short sentences, begin here. “Wonder is the ground of yoga.” “The self is a dancer.” Each sūtra takes two seconds to read, and a lifetime to finish.', mr: 'छोटी वाक्ये आवडत असतील, तर इथून सुरुवात करा. “आश्चर्य हीच योगाची भूमी.” “आत्मा हा नर्तक आहे.” एक सूत्र वाचायला दोन सेकंद लागतात, आणि संपवायला आयुष्य.' } },
  { id: 'pratyabhijna', icon: 'M-8 -10 C-8 -18 9 -18 9 -8 C9 0 0 0 0 7 M0 13 V14', name: { en: 'A question', mr: 'एक प्रश्न' }, book: { en: 'Pratyabhijñā and Tantrāloka', mr: 'प्रत्यभिज्ञा आणि तंत्रालोक' }, text: { en: '“Who am I, really?” Utpaladeva answers with careful arguments, and Abhinavagupta with a whole library in one book. For those who will not believe before they have understood.', mr: '“मी खरा कोण?” उत्पलदेव नेमक्या युक्तिवादांनी उत्तर देतात, आणि अभिनवगुप्त एका ग्रंथात अख्खे ग्रंथालयच मांडतात. समजल्याशिवाय काही मान्य न करणाऱ्यांसाठी हे दार आहे.' } },
  { id: 'saundarya-lahari', icon: 'M0 16 C-18 4 -16 -12 0 -2 C16 -12 18 4 0 16 Z', name: { en: 'A love of beauty', mr: 'सौंदर्याची ओढ' }, book: { en: 'Saundarya-laharī', mr: 'सौंदर्यलहरी' }, text: { en: 'A hundred verses on the Goddess, from her crown to her feet. You may read them as poetry, as prayer, or as a coded book of worship. Many people begin with the music.', mr: 'देवीवरचे शंभर श्लोक, मुकुटापासून पावलांपर्यंत. ते कविता म्हणून वाचा, प्रार्थना म्हणून म्हणा, किंवा पूजेचे सांकेतिक पुस्तक म्हणून उलगडा. अनेक जण तर आधी त्याच्या चालीच्याच प्रेमात पडतात.' } },
  { id: 'kaula-tantras', icon: 'M0 -16 V-15 M0 -10 V4 M-10 -4 H10 M0 4 L-8 16 M0 4 L8 16', name: { en: 'This body', mr: 'हा देह' }, book: { en: 'The Kaula Tantras', mr: 'कौल तंत्रे' }, text: { en: '“The body is a temple.” The Kaulas took that at its word. They held that nothing in life is impure in itself. This is the most disputed door, and the texts themselves warn that it needs a guide.', mr: '“देह हेच मंदिर.” कौलांनी हे शब्दशः घेतले. आयुष्यातली कोणतीच गोष्ट मुळात अपवित्र नाही, असे ते मानत. सर्वांत वादग्रस्त दार हेच. इथे वाटाड्या लागतो, असे खुद्द ग्रंथच बजावतात.' } },
];

export default function WhichDoor() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const door = DOORS[selected];

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg dvar-svg" viewBox="0 0 360 300" aria-hidden="true">
          {DOORS.map((d, i) => {
            const x = 66 + (i % 3) * 114;
            const y = 78 + Math.floor(i / 3) * 144;
            const on = i === selected;
            return (
              <g key={d.id} className={`wheel-season dvar${on ? ' is-on' : ''}`} transform={`translate(${x} ${y})`} onClick={() => setSelected(i)}>
                <path className="dvar-frame" d="M-42 58 V-20 C-42 -72 42 -72 42 -20 V58 Z" />
                <path className="dvar-inside" d="M-32 58 V-18 C-32 -58 32 -58 32 -18 V58 Z" />
                {on
                  ? <path className="dvar-leaf" d="M-32 58 V-18 C-31 -34 -26 -40 -21 -44 L-16 -30 V66 Z M32 58 V-18 C31 -34 26 -40 21 -44 L16 -30 V66 Z" />
                  : <path className="dvar-leaf" d="M-32 58 V-18 C-32 -58 32 -58 32 -18 V58 Z M0 -48 V58 M-6 8 V14 M6 8 V14" />}
                {on && <path className="dvar-icon" d={d.icon} transform="translate(0 6) scale(0.8)" />}
              </g>
            );
          })}
        </svg>
        <div className="lotus-side">
          <p className="cipher-label begam-ask">{mr ? 'आत्ता तुमच्याजवळ काय आहे?' : 'What do you have with you right now?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'दार निवडा' : 'Choose a door'}>
            {DOORS.map((d, i) => (
              <button key={d.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{d.name[lang]}</button>
            ))}
          </div>
          <div className="wheel-panel dvar-panel" aria-live="polite">
            <h3>{door.book[lang]}</h3>
            <p className="dvar-text">{door.text[lang]}</p>
            <p><Link href={`/tantra-texts/${door.id}/`}>{mr ? 'या ग्रंथाकडे जा' : 'Go to this book'}</Link></p>
          </div>
        </div>
      </div>
    </figure>
  );
}
