'use client';

import Link from 'next/link';
import { Glyph } from './Ornaments';
import { useLanguage } from '@/lib/LanguageContext';
import { ERAS_META } from './SectionsGrid';

export default function About() {
  const { lang } = useLanguage();
  const isMr = lang === 'mr';

  // First four eras form the chronological spine (exclude "Across All Eras").
  const eras = ERAS_META.filter((e) => e.id !== 'all');

  return (
    <section id="about" className="frame">
      <div className="shell about-inner">
        <div className="title-block">
          <div className="eyebrow">
            <Glyph /> {isMr ? 'इथून सुरुवात' : 'Begin here'}
          </div>
          <h2>{isMr ? 'तीन हजार वर्षांच्या ज्ञानाची सफर' : 'A journey through three thousand years of knowledge'}</h2>
        </div>

        <p className="about-lede">
          {isMr ? (
            <>
              भारतीय ज्ञानपरंपरेतले ग्रंथ, शास्त्रे आणि जगण्याच्या रीती भारतीय ज्ञान भंडारात एकत्र
              आणल्या आहेत. इ.स.पू. १५०० च्या सुमारास तोंडपाठ जपलेल्या वेदांपासून अलीकडच्या सुधारक आणि
              कवींपर्यंत, तीन हजारांहून अधिक वर्षांचा हा पट आहे. म्हणून इथे सगळे कालक्रमाने मांडले आहे.
              प्रत्येक ग्रंथ त्याच्या काळात ठेवला आहे. तो <strong>श्रुती</strong> आहे की{' '}
              <strong>स्मृती</strong>, आणि त्यात कोणत्या प्रश्नांचा विचार केला आहे, हेही सोबत दिले आहे.
            </>
          ) : (
            <>
              Bhāratīya Jñāna Bhaṇḍāra brings together the texts, the sciences and the ways of
              living of India’s knowledge traditions. They cover more than three thousand years,
              from the Vedas, first handed down by word of mouth around 1500 BCE, to the reformers
              and poets of recent times. So everything here is arranged in order of time. Each work
              stands in its own era, with a note on whether it is <strong>śruti</strong> (heard) or{' '}
              <strong>smṛti</strong> (remembered), and on the questions it asks.
            </>
          )}
        </p>

        <ol className="era-ribbon" aria-label={isMr ? 'कालखंड' : 'Eras'}>
          {eras.map((era) => (
            <li key={era.id} className="era-tick">
              <Link className="era-tick-link" href={`/library/#era-${era.id}`}>
                <span className="era-tick-label">{isMr ? era.deva : era.label}</span>
                <span className="era-tick-period mono">{isMr ? era.periodDeva : era.period}</span>
              </Link>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
