'use client';

import { useState, type ReactNode } from 'react';
import { Glyph } from './Ornaments';
import InfluenceLotus, { EvidenceTag } from './InfluenceLotus';
import { STORY_FIGURES } from './figures/StoryFigures';
import type { TopicContext } from '@/lib/topic-context';
import { useLanguage } from '@/lib/LanguageContext';

type Depth = 0 | 1 | 2;

const DEPTHS = [
  { en: '30 seconds', mr: '३० सेकंद', subEn: 'The one thing', subMr: 'एकच गोष्ट' },
  { en: '5 minutes', mr: '५ मिनिटे', subEn: 'The story and its world', subMr: 'गोष्ट आणि तिचे जग' },
  { en: 'Deep dive', mr: 'सखोल', subEn: 'People, debates, sources', subMr: 'माणसे, वाद, संदर्भ' },
];

function Heading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="tw-hd">
      <div className="eyebrow"><Glyph /> {eyebrow}</div>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

export default function TopicWorld({
  ctx,
  glance,
  source,
  working,
}: {
  ctx: TopicContext;
  glance?: ReactNode;
  source: ReactNode;
  working: ReactNode;
}) {
  const { lang } = useLanguage();
  const mr = lang === 'mr';
  const [depth, setDepth] = useState<Depth>(1);
  const [from, to] = ctx.timeline.range;
  const at = (year: number) => ((year - from) / (to - from)) * 100;

  return (
    <>
      <section className="frame tw-top">
        <div className="shell">
          <div className="tw-depth" role="group" aria-label={mr ? 'किती खोलात वाचायचे?' : 'How deep do you want to go?'}>
            {DEPTHS.map((d, i) => (
              <button key={d.en} type="button" aria-pressed={depth === i} onClick={() => setDepth(i as Depth)}>
                <strong>{mr ? d.mr : d.en}</strong>
                <span>{mr ? d.subMr : d.subEn}</span>
              </button>
            ))}
          </div>
          <p className="tw-hook">{ctx.hook}</p>
          {glance}
        </div>
      </section>

      <div hidden={depth < 1}>
        <section className="frame">
          <div className="shell">
            <Heading eyebrow={mr ? 'गोष्ट' : 'The story'} title={mr ? 'चार टप्प्यांत' : 'In four steps'} />
            <ol className="tw-story">
              {ctx.story.map((s) => {
                const Figure = STORY_FIGURES[s.figure];
                return (
                  <li key={s.figure}>
                    <div className="tw-story-fig"><Figure /></div>
                    <div>
                      <div className="eyebrow">{s.label}</div>
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="frame tw-deep">
          <div className="shell">
            <Heading
              eyebrow={mr ? 'त्यामागचे जग' : 'The world behind it'}
              title={mr ? 'हे तेव्हाच आणि तिथेच का घडले?' : 'Why then, and why there?'}
              note={mr
                ? 'पाकळी जितकी लांब, तितका प्रभाव अधिक. ही लांबी आमचे संपादकीय मत आहे, मोजमाप नाही. प्रत्येक विधानाला किती आधार आहे, ते त्याच्या खुणेवरून कळेल.'
                : 'The longer the petal, the stronger the influence. Lengths are our editorial judgement, not a measurement. The tag on each statement shows how well it is supported.'}
            />
            <InfluenceLotus forces={ctx.forces} />

            <div className="tw-chain">
              <div>
                <div className="eyebrow">{mr ? 'गरजा आणि परिस्थिती' : 'What pushed'}</div>
                <ul>{ctx.chain.pressures.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <span className="tw-arrow" aria-hidden="true">→</span>
              <div className="tw-chain-idea">
                <div className="eyebrow">{mr ? 'कल्पना' : 'The idea'}</div>
                <p>{ctx.chain.idea}</p>
              </div>
              <span className="tw-arrow" aria-hidden="true">→</span>
              <div>
                <div className="eyebrow">{mr ? 'काय बदलले' : 'What it changed'}</div>
                <ul>{ctx.chain.changed.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        {working}
      </div>

      <div hidden={depth < 2}>
        <section className="frame">
          <div className="shell">
            <Heading
              eyebrow={mr ? 'कालरेषा' : 'Timeline'}
              title={mr ? 'संप्रदाय, आणि त्याच वेळी जगात' : 'The school, and the world meanwhile'}
              note={mr ? 'बहुतेक जन्म-मृत्यूची वर्षे अंदाजे आहेत.' : 'Most birth and death years are approximate.'}
            />
            <ol className="tw-lives">
              {ctx.timeline.lives.map((l) => (
                <li key={l.name}>
                  <div className="tw-life-txt">
                    <strong>{l.name}</strong> <span>{l.dates}</span>
                    <em>{l.note}</em>
                  </div>
                  <div className="tw-track" aria-hidden="true">
                    {ctx.timeline.meanwhile.map((m) => (
                      <i key={m.year} style={{ left: `${at(m.year)}%` }} />
                    ))}
                    <b style={{ left: `${at(l.from)}%`, width: `${at(l.to) - at(l.from)}%` }} />
                  </div>
                </li>
              ))}
              <li className="tw-marks" aria-hidden="true">
                <div />
                <div className="tw-track">
                  {ctx.timeline.meanwhile.map((m, i) => (
                    <span key={m.year} style={{ left: `${at(m.year)}%` }}>{mr ? '१२३४५'[i] : i + 1}</span>
                  ))}
                </div>
              </li>
            </ol>
            <ol className="tw-meanwhile">
              {ctx.timeline.meanwhile.map((m, i) => (
                <li key={m.year}>
                  <span className="tw-num" aria-hidden="true">{mr ? '१२३४५'[i] : i + 1}</span>
                  <span><strong>{m.when}</strong> {m.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="frame tw-deep">
          <div className="shell">
            <Heading eyebrow={mr ? 'नेमके काय खरे?' : 'What is really known'} title={mr ? 'नेहमी विचारले जाणारे तीन प्रश्न' : 'Three questions people ask'} />
            <div className="tw-claims">
              {ctx.claims.map((c) => (
                <article key={c.claim}>
                  <EvidenceTag value={c.evidence} />
                  <h3>{c.claim}</h3>
                  <p>{c.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="frame">
          <div className="shell">
            <Heading eyebrow={mr ? 'ग्रंथ' : 'The texts'} title={mr ? 'मूळ ग्रंथ आणि संदर्भ' : 'Original works and sources'} />
            <div className="tw-refs">
              <dl className="tw-texts">
                {ctx.texts.map((x) => (
                  <div key={x.name}>
                    <dt>{x.name} <span>{x.by}</span></dt>
                    <dd>{x.note}</dd>
                  </div>
                ))}
              </dl>
              {source}
            </div>
            <h3 className="tw-src-hd">{mr ? 'संदर्भ आणि पुढील वाचन' : 'Sources and further reading'}</h3>
            <ul className="tw-sources">
              {ctx.sources.map((s) => (
                <li key={s.text}>
                  {s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer">{s.text}</a> : s.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
