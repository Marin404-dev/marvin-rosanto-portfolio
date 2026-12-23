import { useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { HERO, SITE } from './data.js';
import { heroPhoto, heroPhotoTall } from './images.js';

const EASE = [0.16, 1, 0.3, 1];

export default function Home() {
  const section = useRef(null);
  // First big moment: as you scroll past Home, the photo shrinks into a rounded frame and dims, handing over to Work.
  // It follows the scroll exactly and reverses on the way back.
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.84]);
  const radius = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const dim = useTransform(scrollYProgress, [0, 0.9], [1, 0.3]);
  const lift = useTransform(scrollYProgress, [0, 0.32], [0, -36]);
  const fade = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const frameStyle = { scale, borderRadius: radius, opacity: dim };
  const contentStyle = { y: lift, opacity: fade };
  // One arrival moment: the photo comes up from dark and the headline lines rise in.
  const line = (index) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay: 0.15 + index * 0.08, ease: EASE },
  });

  return (
    <section id="home" ref={section} className="v3-home" aria-label="Introduction">
      <motion.div className="v3-home-frame" style={frameStyle}>
        <picture>
          <source media="(max-width: 760px)" srcSet={heroPhotoTall} />
          <img className="v3-home-photo" src={heroPhoto} alt="Marvin Rosanto in a black hoodie, smiling, with warm string lights behind him at night" fetchPriority="high" />
        </picture>
      </motion.div>
      <motion.div
        className="v3-home-veil"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        aria-hidden="true"
      />
      <div className="v3-home-top" aria-hidden="true" />
      <div className="v3-home-shade" aria-hidden="true" />

      <motion.div className="v3-wrap" style={contentStyle}>
        <h1 className="v3-hero-title">
          {HERO.headline.map((text, index) => (
            <motion.span key={text} {...line(index)}>
              {text}
            </motion.span>
          ))}
        </h1>

        <motion.div className="v3-home-foot" {...line(HERO.headline.length)}>
          <div>
            <p className="v3-lead">{HERO.lead}</p>
            <div className="v3-social">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" /> GitHub
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin aria-hidden="true" /> LinkedIn
              </a>
              <a href={SITE.email}>
                <FaEnvelope aria-hidden="true" /> Email
              </a>
            </div>
          </div>
          <div className="v3-actions">
            <a href="#work" className="v3-btn v3-btn--primary">
              View selected work
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a href={SITE.resume} target="_blank" rel="noopener noreferrer" className="v3-btn">
              Download resume
              <Download size={16} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
