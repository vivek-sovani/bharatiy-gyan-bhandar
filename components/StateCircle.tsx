'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';

type Side = 'enemy' | 'friend' | 'apart';
type Text = { en: string; mr: string };
type King = { id: string; name: Text; sense: Text; side: Side; group: 'front' | 'rear' | 'apart'; band: [number, number, number, number]; why: Text };

const SIDES: Record<Side, { label: Text; color: string }> = {
  enemy: { label: { en: 'Likely against you', mr: 'बहुधा विरोधात' }, color: 'var(--ac-order)' },
  friend: { label: { en: 'Likely with you', mr: 'बहुधा तुमच्या बाजूने' }, color: 'var(--ac-liberation)' },
  apart: { label: { en: 'Can tip the balance', mr: 'पारडे कुठेही झुकवू शकतो' }, color: 'var(--ac-ethics)' },
};

const GROUPS: { id: King['group']; label: Text }[] = [
  { id: 'front', label: { en: 'In front', mr: 'समोर' } },
  { id: 'rear', label: { en: 'Behind', mr: 'मागे' } },
  { id: 'apart', label: { en: 'Stronger powers', mr: 'दोघांहून बलाढ्य' } },
];

const ring = (n: number): [number, number] => [34 + n * 27, 61 + n * 27];
const front = (n: number): King['band'] => [...ring(n), 24, 156];
const rear = (n: number): King['band'] => [...ring(n), 204, 336];

// The twelve kings of Arthaśāstra 6.2: the eleven here and the conqueror (vijigīṣu) at the centre.
const KINGS: King[] = [
  {
    id: 'ari', name: { en: 'Ari', mr: 'अरी' }, sense: { en: 'The enemy', mr: 'शत्रू' }, side: 'enemy', group: 'front', band: front(0),
    why: { en: 'Shares your border, so what you gain is likely to be what this king loses.', mr: 'सीमेला सीमा लागलेली. तुमचे फावले की याचे बिनसते, म्हणून बहुधा वैरच.' },
  },
  {
    id: 'mitra', name: { en: 'Mitra', mr: 'मित्र' }, sense: { en: 'The friend', mr: 'मित्र राजा' }, side: 'friend', group: 'front', band: front(1),
    why: { en: 'Borders your enemy on the far side. You share a rival, which makes you natural allies.', mr: 'शत्रूच्या पलीकडे याचे राज्य. शत्रू दोघांचाही एकच, म्हणून आपोआप मैत्री.' },
  },
  {
    id: 'arimitra', name: { en: 'Ari-mitra', mr: 'अरिमित्र' }, sense: { en: 'The enemy’s friend', mr: 'शत्रूचा मित्र' }, side: 'enemy', group: 'front', band: front(2),
    why: { en: 'Borders your friend, and so leans towards your enemy.', mr: 'तुमच्या मित्राचा हा शेजारी, म्हणून त्याचे वैरी तेच याचे मित्र. कल तुमच्या शत्रूकडे.' },
  },
  {
    id: 'mitramitra', name: { en: 'Mitra-mitra', mr: 'मित्रमित्र' }, sense: { en: 'The friend’s friend', mr: 'मित्राचा मित्र' }, side: 'friend', group: 'front', band: front(3),
    why: { en: 'One more step out, the pattern turns again and favours you.', mr: 'आणखी एक राज्य ओलांडले, की पुन्हा तुमच्या बाजूचा राजा भेटतो.' },
  },
  {
    id: 'arimitramitra', name: { en: 'Ari-mitra-mitra', mr: 'अरिमित्रमित्र' }, sense: { en: 'The friend of the enemy’s friend', mr: 'शत्रूच्या मित्राचा मित्र' }, side: 'enemy', group: 'front', band: front(4),
    why: { en: 'The furthest king in front. Far away, but still counted on the enemy’s side.', mr: 'समोरच्या रांगेतला शेवटचा. लांब असला, तरी शत्रूचाच माणूस समजायचा.' },
  },
  {
    id: 'parshnigraha', name: { en: 'Pārṣṇi-grāha', mr: 'पार्ष्णिग्राह' }, sense: { en: 'The heel-catcher', mr: 'मागून टाच धरणारा' }, side: 'enemy', group: 'rear', band: rear(0),
    why: { en: 'The neighbour behind you, who may attack while you march forward.', mr: 'पाठीमागचा शेजारी. तुम्ही पुढे मोहिमेवर निघालात, की हा मागून हल्ला करायचा.' },
  },
  {
    id: 'akranda', name: { en: 'Ākranda', mr: 'आक्रंद' }, sense: { en: 'The friend you call on behind', mr: 'पाठीमागचा, हाकेला धावणारा मित्र' }, side: 'friend', group: 'rear', band: rear(1),
    why: { en: 'Borders the heel-catcher, and can hold that king back for you.', mr: 'पार्ष्णिग्राहाच्या पलीकडचा राजा. तुम्ही मोहिमेवर असताना त्याला हा थोपवून धरतो.' },
  },
  {
    id: 'parshni-asara', name: { en: 'Pārṣṇi-grāhāsāra', mr: 'पार्ष्णिग्राहासार' }, sense: { en: 'The heel-catcher’s ally', mr: 'पार्ष्णिग्राहाचा मित्र' }, side: 'enemy', group: 'rear', band: rear(2),
    why: { en: 'The same alternation runs behind you: this king supports the heel-catcher.', mr: 'पाठीमागेही तोच खेळ. हा पार्ष्णिग्राहाच्या मदतीला येतो.' },
  },
  {
    id: 'akranda-asara', name: { en: 'Ākrandāsāra', mr: 'आक्रंदासार' }, sense: { en: 'The rear friend’s ally', mr: 'मागच्या मित्राचा मित्र' }, side: 'friend', group: 'rear', band: rear(3),
    why: { en: 'Supports your friend in the rear, and so supports you.', mr: 'आक्रंदाच्या पाठीशी उभा राहतो, म्हणजे पर्यायाने तुमच्याच.' },
  },
  {
    id: 'madhyama', name: { en: 'Madhyama', mr: 'मध्यम' }, sense: { en: 'The middle king', mr: 'मधला राजा' }, side: 'apart', group: 'apart', band: [34, 88, -24, 24],
    why: { en: 'Borders both you and your enemy, and is strong enough to help or resist either of you.', mr: 'तुमची आणि शत्रूची, दोघांचीही सीमा याला लागते. ज्याच्या बाजूने उभा राहील त्याचे पारडे जड, इतका हा बलवान.' },
  },
  {
    id: 'udasina', name: { en: 'Udāsīna', mr: 'उदासीन' }, sense: { en: 'The king who stands apart', mr: 'अलिप्त राजा' }, side: 'apart', group: 'apart', band: [115, 169, -24, 24],
    why: { en: 'Lies outside these quarrels and is stronger than all the others. Best not made an enemy.', mr: 'या भांडणांत न पडणारा, पण सर्वांत बलवान. याच्याशी वैर नको.' },
  },
];

const point = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
};
const arc = ([r0, r1, a, b]: King['band']) =>
  `M${point(r0, a)} L${point(r1, a)} A${r1} ${r1} 0 0 1 ${point(r1, b)} L${point(r0, b)} A${r0} ${r0} 0 0 0 ${point(r0, a)} Z`;

export default function StateCircle() {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [selected, setSelected] = useState(0);
  const king = KINGS[selected];
  const num = (i: number) => (i + 1).toLocaleString(mr ? 'mr-IN' : 'en-IN');

  return (
    <figure className="wheel">
      <div className="lotus">
        <svg className="wheel-svg" viewBox="-172 -172 344 344" aria-hidden="true">
          {KINGS.map((k, i) => (
            <g key={k.id} className="wheel-season" onClick={() => setSelected(i)}>
              <path d={arc(k.band)} className={`wheel-cell ${k.side === 'enemy' ? 'is-rises' : 'is-gathers'}`} style={{ color: SIDES[k.side].color }} />
              <text
                transform={`translate(${point((k.band[0] + k.band[1]) / 2, (k.band[2] + k.band[3]) / 2)})`}
                textAnchor="middle"
                className={k.side === 'enemy' ? 'circle-num is-dark' : 'circle-num'}
              >
                {num(i)}
              </text>
            </g>
          ))}
          <circle r={30} className="circle-you" />
          <text className="wheel-mid" textAnchor="middle">{mr ? 'तुम्ही' : 'You'}</text>
          <path d={arc(king.band)} className="wheel-pick" />
        </svg>

        <div className="lotus-side">
          {GROUPS.map((g) => (
            <div key={g.id} className="circle-group" role="group" aria-labelledby={`circle-${g.id}`}>
              <span id={`circle-${g.id}`}>{g.label[lang]}</span>
              <div className="lotus-keys">
                {KINGS.map((k, i) => k.group === g.id && (
                  <button key={k.id} type="button" className="lotus-key wheel-key" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                    {num(i)} · {k.name[lang]}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="wheel-panel" aria-live="polite">
            <h3>{king.name[lang]} <span>{king.sense[lang]}</span></h3>
            <ul>
              <li>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <rect x={1} y={1} width={18} height={18} className={`wheel-cell ${king.side === 'enemy' ? 'is-rises' : 'is-gathers'}`} style={{ color: SIDES[king.side].color }} />
                </svg>
                <strong>{SIDES[king.side].label[lang]}</strong>
              </li>
            </ul>
            <p>{king.why[lang]}</p>
          </div>
        </div>
      </div>
      <figcaption>
        {mr
          ? 'अर्थशास्त्र ६.२ मधले बारा राजे: एक तुम्ही, म्हणजे विजयाची आस धरणारा ‘विजिगीषू’, आणि बाकीचे अकरा. कल्पना यावी म्हणून हे सोपे करून काढले आहे; राज्ये प्रत्यक्षात अशी गोलात मांडलेली नसत. राजा कोणाची बाजू घेईल, हे त्याच्या मनसुब्यांवर आणि ताकदीवरही ठरते.'
          : 'The twelve kings of Arthaśāstra 6.2: you, the would-be conqueror (vijigīṣu), and eleven others. This is a simplified diagram, not a map. How a king really acts also depends on his aims and strength.'}
      </figcaption>
    </figure>
  );
}
