'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

const ITEMS = [
  { script: 'शास्त्र', en: ['The pandits', 'In Sanskrit and Bengali: “Show me the verse!”', 'He quotes their own books back at them. Manu asks the widow to live simply, not to die. In 1818 and 1820 he published dialogues on this.'],
    mr: ['पंडित', 'संस्कृत आणि बंगालीत: ‘वचन दाखवा!’', 'राममोहन राय पंडितांचेच ग्रंथ त्यांच्यापुढे ठेवतात. मनू विधवेला साधेपणाने जगायला सांगतात, मरायला नाही. १८१८ आणि १८२० मध्ये त्यांनी यावर संवाद छापले.'] },
  { script: 'সংবাদ', en: ['Neighbours', 'In Bengali: a newspaper', 'From 1821 the Sambād Kaumudī spoke in the language of Calcutta’s streets. A reform nobody can read reaches nobody.'],
    mr: ['शेजारी', 'बंगालीत: वर्तमानपत्र', '१८२१ पासून ‘संवाद कौमुदी’ कोलकात्याच्या लोकांच्या भाषेत निघू लागली. जी सुधारणा कोणाला वाचताच येत नाही, ती कोणापर्यंत पोहोचणार?'] },
  { script: 'مرآت', en: ['Muslim scholars', 'In Persian and Arabic: one God', 'His first book was in Persian, with an Arabic preface. In 1822 came a Persian paper. He closed it in 1823 in protest against the new press rules.'],
    mr: ['मुस्लिम विद्वान', 'फारसी आणि अरबीत: देव एकच', 'राममोहन रायांचे पहिले पुस्तक फारसीत होते, प्रस्तावना अरबीत. १८२२ मध्ये फारसी वर्तमानपत्र काढले, आणि छपाईवरच्या नव्या बंधनांच्या निषेधात १८२३ मध्ये बंदही केले.'] },
  { script: 'Sir,', en: ['The governor', 'In English: the law', 'In 1823 he asked for teaching in mathematics and science. On 4 December 1829 Bentinck banned satī in Bengal.'],
    mr: ['गव्हर्नर', 'इंग्रजीत: कायदा', '१८२३ मध्ये राममोहन रायांनी गणित आणि विज्ञान शिकवण्याची मागणी केली. ४ डिसेंबर १८२९ ला बेंटिंकने बंगालमध्ये सतीवर बंदी घातली.'] },
  { script: 'London', en: ['Parliament', 'In person: across the sea', 'Opponents appealed to London against the ban. He travelled there and argued for it. In 1832 the appeal was dismissed. In 1833 he died in Bristol.'],
    mr: ['पार्लमेंट', 'स्वतः जाऊन: समुद्रापार', 'बंदीविरुद्ध विरोधकांनी लंडनला अपील केले. राममोहन रायही तिथे गेले आणि बंदीची बाजू मांडली. १८३२ मध्ये अपील फेटाळले गेले. १८३३ मध्ये ब्रिस्टलला त्यांचे निधन झाले.'] },
];

export default function OneCaseManyReaders() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const item = ITEMS[selected];
  const [, title, body] = mr ? item.mr : item.en;

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg patra-svg" viewBox="0 0 280 190" aria-hidden="true">
          <path className="patra-envelope" d="M40 74H240V176H40Z" />
          <path className="patra-sheet" d="M58 14H222V130H58Z" />
          <text className="patra-script" x="140" y="58">{item.script}</text>
          <path className="patra-lines" d="M78 78H202M78 92H202M78 106H160" />
          <path className="patra-front" d="M40 74L140 136L240 74V176H40Z" />
          <circle className="patra-seal" cx="140" cy="140" r="13" />
        </svg>
        <div className="lotus-side">
          <p className="begam-ask">{mr ? 'विधवांना जाळणे थांबवायचे आहे. पत्र कोणाला लिहायचे, आणि कोणत्या भाषेत?' : 'He wants the burning of widows to end. To whom shall he write, and in which language?'}</p>
          <div className="lotus-keys" role="group" aria-label={mr ? 'वाचणारा निवडा' : 'Choose a reader'}>
            {ITEMS.map((it, i) => (
              <button key={i} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>{(mr ? it.mr : it.en)[0]}</button>
            ))}
          </div>
          <div className="wheel-panel patra-panel" aria-live="polite">
            <h3>{title}</h3>
            <p className="patra-text">{body}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'पत्रावरचे शब्द फक्त भाषेची खूण म्हणून आहेत, अवतरणे नाहीत.'
          : 'The words on the letters are only signs for the language, not quotations.'}
      </figcaption>
    </figure>
  );
}
