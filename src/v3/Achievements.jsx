import { useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ACHIEVEMENTS } from './data.js';
import { CERTIFICATE_IMAGES, COMPETITION_PHOTOS } from './images.js';

const TABS = [
  { id: 'competitions', label: 'Competitions' },
  { id: 'certifications', label: 'Certifications' },
];

function Competitions() {
  const [photo, setPhoto] = useState(0);
  const current = COMPETITION_PHOTOS[photo];

  return (
    <div className="v3-competitions">
      <div>
        <ol className="v3-competition-list">
          {ACHIEVEMENTS.competitions.map((item) => (
            <li key={item.title}>
              <p className="v3-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
        <div className="v3-photo-picks" role="group" aria-label="Competition photos">
          {COMPETITION_PHOTOS.map((item, index) => (
            <button key={item.src} type="button" aria-pressed={index === photo} aria-label={`Show photo: ${item.alt}`} onClick={() => setPhoto(index)}>
              <img src={item.src} alt="" loading="lazy" style={{ objectPosition: item.position }} />
            </button>
          ))}
        </div>
      </div>
      <div className="v3-photo-frame">
        <AnimatePresence initial={false}>
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            loading="lazy"
            style={{ objectPosition: current.position }}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}

function Certifications() {
  const dialog = useRef(null);
  const opener = useRef(null);
  const [open, setOpen] = useState(0);
  const certificate = ACHIEVEMENTS.certifications[open];

  // The native dialog keeps focus inside and closes on Esc; on close, focus goes back to the card that opened it.
  const show = (index, event) => {
    opener.current = event.currentTarget;
    setOpen(index);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="v3-certificates">
        {ACHIEVEMENTS.certifications.map((item, index) => (
          <li key={item.title}>
            <button type="button" className="v3-cert-open" onClick={(event) => show(index, event)} aria-label={`View ${item.title} certificate`}>
              <img src={CERTIFICATE_IMAGES[index]} alt={`${item.title} certificate`} loading="lazy" />
            </button>
            <p className="v3-year">{item.issuer}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="v3-dialog"
        aria-label={`${certificate.title} certificate`}
        onClose={() => opener.current?.focus()}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <button type="button" className="v3-dialog-close" onClick={() => dialog.current?.close()} aria-label="Close certificate preview">
          <X size={20} aria-hidden="true" />
        </button>
        <img src={CERTIFICATE_IMAGES[open]} alt={`${certificate.title} certificate enlarged`} />
        <p className="v3-year">{certificate.issuer}</p>
        <h3>{certificate.title}</h3>
      </dialog>
    </>
  );
}

export default function Achievements() {
  const [tab, setTab] = useState('competitions');
  const tabs = useRef([]);

  const onKeyDown = (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = (TABS.findIndex((item) => item.id === tab) + 1) % TABS.length;
    setTab(TABS[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section className="v3-achievements" data-nav="about" aria-labelledby="v3-achievements-title">
      <div className="v3-wrap">
        <div className="v3-section-head v3-section-head--wide">
          <h2 id="v3-achievements-title">{ACHIEVEMENTS.title}</h2>
          <p>{ACHIEVEMENTS.lead}</p>
          <p className="v3-aside">{ACHIEVEMENTS.aside}</p>
        </div>

        <div className="v3-pill-tabs" role="tablist" aria-label="Achievements and certifications" onKeyDown={onKeyDown}>
          {TABS.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={`v3-ach-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              aria-controls="v3-ach-panel"
              tabIndex={tab === item.id ? 0 : -1}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div id="v3-ach-panel" role="tabpanel" aria-labelledby={`v3-ach-tab-${tab}`} className="v3-ach-panel">
          {tab === 'competitions' ? <Competitions /> : <Certifications />}
        </div>
      </div>
    </section>
  );
}
