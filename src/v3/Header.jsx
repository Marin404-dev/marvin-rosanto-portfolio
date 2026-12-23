import { useEffect, useId, useState } from 'react';
import Logo from './Logo.jsx';
import { SITE } from './data.js';

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Header() {
  const [active, setActive] = useState('home');
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  // Light up the menu item for the section crossing the upper part of the screen.
  // Sections without their own menu item (tech stack, GitHub, achievements) name theirs in data-nav.
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.dataset.nav ?? visible.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // At the top the bar stays clear over the photo; as soon as you start scrolling it gets a solid backing.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const linkProps = (link) => ({
    href: `#${link.id}`,
    'aria-current': active === link.id ? 'page' : undefined,
    onClick: () => {
      setActive(link.id);
      setMenuOpen(false);
    },
  });

  return (
    <header className="v3-header" data-solid={solid || menuOpen}>
      <div className="v3-wrap">
        <a href="#home" className="v3-brand" aria-label={`${SITE.name}, home`}>
          <Logo />
          <span aria-hidden="true">{SITE.name}</span>
        </a>

        <nav className="v3-nav" aria-label="Primary navigation">
          {LINKS.map((link) => (
            <a key={link.id} {...linkProps(link)}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="v3-menu-button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav id={menuId} className="v3-menu" aria-label="Mobile navigation">
          {LINKS.map((link) => (
            <a key={link.id} {...linkProps(link)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
