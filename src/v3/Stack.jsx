import { useState } from 'react';
import { Database } from 'lucide-react';
import { FaCss3Alt, FaDocker, FaHtml5, FaJava, FaJsSquare, FaLaravel, FaNodeJs, FaPhp, FaReact, FaTheaterMasks, FaVuejs } from 'react-icons/fa';
import { RiTailwindCssFill } from 'react-icons/ri';
import { SiCypress, SiExpress, SiMysql, SiPostgresql, SiPostman, SiSelenium, SiTypescript } from 'react-icons/si';
import { PROJECTS, STACK, TOOL_GROUPS, toolUsage } from './data.js';
import { PROJECT_IMAGES } from './images.js';

// Same icons as the V2 tech stack, plus TypeScript.
const TOOL_ICONS = {
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  JavaScript: FaJsSquare,
  TypeScript: SiTypescript,
  React: FaReact,
  Vue: FaVuejs,
  Tailwind: RiTailwindCssFill,
  'Node.js': FaNodeJs,
  'Express.js': SiExpress,
  Laravel: FaLaravel,
  Java: FaJava,
  PHP: FaPhp,
  Selenium: SiSelenium,
  Postman: SiPostman,
  Cypress: SiCypress,
  Playwright: FaTheaterMasks,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  MSSQL: Database,
  Docker: FaDocker,
};

const SHORT_TITLES = { lokalist: 'Tourism & Local Business' };

export default function Stack() {
  const [tool, setTool] = useState('JavaScript');
  const usage = toolUsage(tool);
  const lit = new Set(usage.projects.map((project) => project.id));

  return (
    <section className="v3-stack" data-nav="about" aria-labelledby="v3-stack-title">
      <div className="v3-wrap v3-stack-grid">
        <div>
          <div className="v3-section-head">
            <h2 id="v3-stack-title">{STACK.title}</h2>
            <p>{STACK.lead}</p>
          </div>

          <div className="v3-tool-groups">
            {TOOL_GROUPS.map((group) => (
              <div key={group.title} className="v3-tool-group" role="group" aria-labelledby={`v3-group-${group.title}`}>
                <h3 id={`v3-group-${group.title}`}>{group.title}</h3>
                <div className="v3-chips">
                  {group.tools.map((name) => {
                    const Icon = TOOL_ICONS[name];
                    return (
                      <button
                        key={name}
                        type="button"
                        className="v3-chip"
                        aria-pressed={tool === name}
                        onClick={() => setTool(name)}
                        onFocus={() => setTool(name)}
                        onPointerEnter={() => setTool(name)}
                      >
                        {Icon && <Icon aria-hidden="true" />}
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="v3-usage">
          <div aria-live="polite">
            <p className="v3-usage-title">{tool}</p>
            {usage.label && <p className="v3-usage-count">{usage.label}</p>}
            <p className="v3-usage-note">{usage.note}</p>
          </div>
          <ul className="v3-usage-projects">
            {PROJECTS.map((project) => (
              <li key={project.id} data-lit={lit.has(project.id)}>
                <img src={PROJECT_IMAGES[project.id].thumb} alt="" loading="lazy" />
                <span>
                  {SHORT_TITLES[project.id] ?? project.title}
                  {lit.has(project.id) && <span className="v3-sr-only"> uses {tool}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
