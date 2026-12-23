import { useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from 'framer-motion';
import { BriefcaseBusiness, Download, GraduationCap, Mail } from 'lucide-react';
import { ABOUT, SITE } from './data.js';
import { aboutPortrait } from './images.js';

const FACT_ICONS = [BriefcaseBusiness, GraduationCap];

export default function About() {
  const portrait = useRef(null);
  // A small touch: the portrait frame eases into shape as it arrives.
  const { scrollYProgress } = useScroll({ target: portrait, offset: ['start end', 'start 45%'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 16]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.45, 1]);

  return (
    <section id="about" className="v3-about" aria-labelledby="v3-about-title">
      <div className="v3-wrap v3-about-grid">
        <motion.img
          ref={portrait}
          className="v3-portrait"
          src={aboutPortrait}
          alt="Portrait of Marvin Rosanto smiling at night"
          loading="lazy"
          style={{ scale, borderRadius: radius, opacity }}
        />

        <div className="v3-about-body">
          <p className="v3-aside">{ABOUT.aside}</p>
          <h2 id="v3-about-title" className="v3-display">{ABOUT.title}</h2>
          <div className="v3-about-text">
            {ABOUT.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <dl className="v3-facts">
            {ABOUT.facts.map((fact, index) => {
              const Icon = FACT_ICONS[index];
              return (
                <div key={fact.label}>
                  <dt>
                    <Icon size={16} aria-hidden="true" />
                    {fact.label}
                  </dt>
                  <dd>
                    {fact.title}
                    <span>{fact.note}</span>
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="v3-actions">
            <a href={SITE.resume} target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn--primary">
              <Download size={16} aria-hidden="true" /> Download resume
            </a>
            <a href="#contact" className="v3-btn">
              <Mail size={16} aria-hidden="true" /> Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
