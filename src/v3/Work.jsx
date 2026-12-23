import { useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { FaCss3Alt, FaDocker, FaGithub, FaHtml5, FaJsSquare, FaNodeJs, FaPhp, FaReact } from 'react-icons/fa';
import { RiTailwindCssFill } from 'react-icons/ri';
import { SiExpress, SiFigma, SiFirebase, SiGooglemaps, SiMysql, SiPostgresql, SiSelenium, SiTypescript, SiVercel, SiVite } from 'react-icons/si';
import { PROJECTS, WORK, currentScreen, testedWith } from './data.js';
import { PROJECT_IMAGES } from './images.js';

const TAG_ICONS = {
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  JavaScript: FaJsSquare,
  TypeScript: SiTypescript,
  React: FaReact,
  'Tailwind CSS': RiTailwindCssFill,
  'Node.js': FaNodeJs,
  'Express.js': SiExpress,
  PHP: FaPhp,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Docker: FaDocker,
  Firebase: SiFirebase,
  Figma: SiFigma,
  Vite: SiVite,
  Vercel: SiVercel,
  'Google Maps API': SiGooglemaps,
  Selenium: SiSelenium,
};

const NEXT_KEYS = ['ArrowDown', 'ArrowRight'];
const PREV_KEYS = ['ArrowUp', 'ArrowLeft'];

export default function Work() {
  const [index, setIndex] = useState(0);
  const [pickedScreen, setPickedScreen] = useState(null);
  const tabs = useRef([]);
  const section = useRef(null);
  // The other half of the first moment: the Work frame grows into place as Home shrinks away.
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'start 20%'] });
  const grow = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const appear = useTransform(scrollYProgress, [0, 0.7], [0.25, 1]);
  const stageStyle = { scale: grow, opacity: appear };
  const project = PROJECTS[index];
  const screen = currentScreen(project, pickedScreen);
  const images = screen ? PROJECT_IMAGES[project.id].screens[screen.id] : PROJECT_IMAGES[project.id];
  const imageKey = screen ? `${project.id}-${screen.id}` : project.id;
  const tested = testedWith(project);

  const select = (next, focus = false) => {
    const wrapped = (next + PROJECTS.length) % PROJECTS.length;
    setIndex(wrapped);
    setPickedScreen(null);
    if (focus) tabs.current[wrapped]?.focus();
  };

  // Arrow keys move between projects, Home and End jump to the first and last.
  const onKeyDown = (event) => {
    if (NEXT_KEYS.includes(event.key)) select(index + 1, true);
    else if (PREV_KEYS.includes(event.key)) select(index - 1, true);
    else if (event.key === 'Home') select(0, true);
    else if (event.key === 'End') select(PROJECTS.length - 1, true);
    else return;
    event.preventDefault();
  };

  const swap = {
    initial: { opacity: 0, scale: 0.985 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    <section id="work" ref={section} className="v3-work" aria-labelledby="v3-work-title">
      <div className="v3-work-glow" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={imageKey}
            src={images.glow}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>
      </div>

      <div className="v3-wrap v3-work-grid">
        <div>
          <div className="v3-work-head">
            <h2 id="v3-work-title">{WORK.title}</h2>
            <p>{WORK.lead}</p>
          </div>

          <div className="v3-tabs" role="tablist" aria-label="Projects" onKeyDown={onKeyDown}>
            {PROJECTS.map((item, i) => {
              const selected = i === index;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabs.current[i] = node;
                  }}
                  id={`v3-tab-${item.id}`}
                  type="button"
                  role="tab"
                  className="v3-tab"
                  aria-selected={selected}
                  aria-controls="v3-project"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                >
                  {selected && (
                    <motion.span
                      layoutId="v3-tab-active"
                      className="v3-tab-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                      aria-hidden="true"
                    />
                  )}
                  <img src={PROJECT_IMAGES[item.id].thumb} alt="" loading="lazy" />
                  <span className="v3-tab-text">
                    <b className={item.shortTitle ? 'v3-wide-only' : undefined}>{item.title}</b>
                    {item.shortTitle && <b className="v3-phone-only">{item.shortTitle}</b>}
                    <span>{item.type}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="v3-project" className="v3-project" role="tabpanel" aria-labelledby={`v3-tab-${project.id}`}>
          <div className="v3-pin">
            <motion.div className="v3-stage" style={stageStyle}>
              <AnimatePresence initial={false}>
                <motion.img key={`${imageKey}-glow`} className="v3-stage-glow" src={images.glow} alt="" {...swap} />
              </AnimatePresence>
              <AnimatePresence initial={false}>
                <motion.img
                  key={imageKey}
                  className="v3-stage-device"
                  src={images.device}
                  alt={`${project.title}${screen ? ` ${screen.label}` : ''} project preview`}
                  {...swap}
                />
              </AnimatePresence>
            </motion.div>
            {screen && (
              <div className="v3-pill-tabs v3-screens" role="group" aria-label={`${project.title} screens`}>
                {project.screens.map((item) => (
                  <button key={item.id} type="button" aria-pressed={item.id === screen.id} onClick={() => setPickedScreen(item.id)}>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <motion.div className="v3-detail" key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {screen?.note && (
                <p className="v3-screen-note" aria-live="polite">
                  <b>
                    {screen.label}, {screen.date}
                  </b>{' '}
                  {screen.note}
                </p>
              )}
            </div>
            <ul className="v3-tags" aria-label="Built with">
              {project.tags.map((tag) => {
                const Icon = TAG_ICONS[tag];
                return (
                  <li key={tag}>
                    {Icon && <Icon aria-hidden="true" />}
                    {tag}
                  </li>
                );
              })}
            </ul>
            <div className="v3-detail-side">
              {tested.length > 0 && <p className="v3-tested">Tested with {tested.join(', ')}</p>}
              {project.links.length > 0 && (
                <div className="v3-links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="v3-btn">
                      {link.kind === 'github' ? <FaGithub aria-hidden="true" /> : <ExternalLink size={16} aria-hidden="true" />}
                      {link.label}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
