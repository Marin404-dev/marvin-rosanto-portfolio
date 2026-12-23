import { useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { CONTACT, SITE } from './data.js';
import { contactLights } from './images.js';

export default function Contact() {
  const section = useRef(null);
  // Last big moment: the lights grow from a framed window to the full screen as Contact arrives,
  // then drift very slightly while you are here.
  const { scrollYProgress: arrive } = useScroll({ target: section, offset: ['start end', 'start start'] });
  const { scrollYProgress: pass } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const side = useTransform(arrive, [0, 1], [7, 0]);
  const edge = useTransform(arrive, [0, 1], [9, 0]);
  const round = useTransform(arrive, [0, 1], [28, 0]);
  const clipPath = useMotionTemplate`inset(${edge}% ${side}% ${edge}% ${side}% round ${round}px)`;
  const drift = useTransform(pass, [0, 1], ['-3%', '3%']);

  return (
    <section id="contact" ref={section} className="v3-contact" aria-labelledby="v3-contact-title">
      <motion.div className="v3-contact-window" style={{ clipPath }} aria-hidden="true">
        <motion.img className="v3-contact-lights" src={contactLights} alt="" loading="lazy" style={{ y: drift }} />
      </motion.div>
      <div className="v3-contact-shade" aria-hidden="true" />

      <div className="v3-wrap v3-contact-grid">
        <div className="v3-contact-intro">
          <h2 id="v3-contact-title" className="v3-giant">{CONTACT.title}</h2>
          <p className="v3-aside">{CONTACT.aside}</p>
          <p className="v3-contact-lead">{CONTACT.lead}</p>
          <ul className="v3-contact-facts">
            <li>
              <a href={SITE.email}>
                <Mail size={17} aria-hidden="true" />
                {CONTACT.emailAddress}
              </a>
            </li>
            <li>
              <MapPin size={17} aria-hidden="true" />
              {CONTACT.location}
            </li>
          </ul>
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

        {/* Same behaviour as V2: the form opens the visitor's email app with the message. */}
        <form className="v3-form" action={SITE.email} method="POST" encType="text/plain">
          <div className="v3-form-row">
            <label>
              Your name
              <input type="text" name="name" placeholder="John Doe" autoComplete="name" required />
            </label>
            <label>
              Your email
              <input type="email" name="email" placeholder="john@example.com" autoComplete="email" required />
            </label>
          </div>
          <label>
            Your message
            <textarea name="message" placeholder="Tell me about your project..." rows={5} required />
          </label>
          <button type="submit" className="v3-btn v3-btn--primary">
            <Send size={16} aria-hidden="true" /> Send message
          </button>
        </form>
      </div>
    </section>
  );
}
