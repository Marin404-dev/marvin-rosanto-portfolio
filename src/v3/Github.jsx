import { useEffect, useMemo, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { GITHUB, SITE, activityLevel } from './data.js';

const plural = (count) => `${count} contribution${count === 1 ? '' : 's'}`;

function Calendar({ calendar }) {
  const maximum = useMemo(
    () => Math.max(...calendar.weeks.flatMap((week) => week.contributionDays.map((day) => day.contributionCount)), 1),
    [calendar],
  );

  // The year lights up once, left to right, like lights switching on.
  return (
    <div className="v3-calendar-scroll">
      <motion.div
        className="v3-calendar"
        role="img"
        aria-label={`GitHub contributions over the last year: ${plural(calendar.totalContributions)}`}
        initial="off"
        whileInView="on"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ on: { transition: { staggerChildren: 0.014 } } }}
      >
        {calendar.weeks.map((week, index) => (
          <motion.div
            key={week.contributionDays[0]?.date ?? index}
            className="v3-week"
            variants={{ off: { opacity: 0.15 }, on: { opacity: 1, transition: { duration: 0.25 } } }}
          >
            {week.contributionDays.map((day) => (
              <span
                key={day.date}
                className="v3-day"
                data-level={activityLevel(day.contributionCount, maximum)}
                title={`${plural(day.contributionCount)} on ${day.date}`}
              />
            ))}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Github() {
  const [calendar, setCalendar] = useState(null);
  const [error, setError] = useState(false);

  // Same data source as V2.
  useEffect(() => {
    let active = true;
    fetch('/api/github-contributions')
      .then((response) => {
        if (!response.ok) throw new Error('GitHub activity unavailable');
        return response.json();
      })
      .then((data) => active && setCalendar(data))
      .catch(() => active && setError(true));
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="v3-github" data-nav="about" aria-labelledby="v3-github-title">
      <div className="v3-wrap">
        <div className="v3-github-head">
          <h2 id="v3-github-title">{GITHUB.title}</h2>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="v3-btn">
            <FaGithub aria-hidden="true" /> View GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {calendar && <Calendar calendar={calendar} />}
        {!calendar && <p className="v3-github-status">{error ? GITHUB.unavailable : GITHUB.loading}</p>}

        {calendar && (
          <div className="v3-github-meta">
            <span>{calendar.totalContributions} contributions / past 12 months</span>
            <span className="v3-legend" aria-label="Contribution intensity legend">
              Less
              {[0, 1, 2, 3, 4].map((level) => (
                <span key={level} className="v3-day" data-level={level} aria-hidden="true" />
              ))}
              More
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
