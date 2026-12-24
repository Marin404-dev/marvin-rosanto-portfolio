import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS, PROJECTS, TOOL_GROUPS, activityLevel, currentScreen, projectsUsingTool, testedWith, toolMatchesTag, toolUsage } from './data.js';
import { PROJECT_IMAGES } from './images.js';

const titles = (projects) => projects.map((project) => project.id);

describe('projectsUsingTool', () => {
  it('finds every project tagged with a tool', () => {
    expect(titles(projectsUsingTool('MySQL'))).toEqual(['lokalist', 'laundry', 'pma', 'ultrapark']);
    expect(titles(projectsUsingTool('Node.js'))).toEqual(['kinsenas', 'laundry', 'ultrapark']);
  });

  it('matches a tool whose project tag is spelled differently', () => {
    expect(titles(projectsUsingTool('Tailwind'))).toEqual(['kinsenas', 'portfolio']);
  });

  it('counts Kinsenas for each stack tool it was built with', () => {
    for (const tool of ['TypeScript', 'React', 'Tailwind', 'Node.js', 'Express.js', 'PostgreSQL', 'Docker']) {
      expect(titles(projectsUsingTool(tool))).toContain('kinsenas');
    }
  });

  it('counts this portfolio for the languages it is written in', () => {
    for (const tool of ['JavaScript', 'CSS']) {
      expect(titles(projectsUsingTool(tool))).toContain('portfolio');
    }
  });

  it('ignores letter case and surrounding spaces', () => {
    expect(toolMatchesTag('mysql', ' MySQL ')).toBe(true);
  });

  it('returns nothing for a tool no project uses', () => {
    expect(projectsUsingTool('MSSQL')).toEqual([]);
  });

  it('does not match a tool against a longer name that only contains it', () => {
    expect(toolMatchesTag('Java', 'JavaScript')).toBe(false);
    expect(titles(projectsUsingTool('Java'))).toEqual([]);
  });
});

describe('testedWith', () => {
  it('lists the testing tools in a project’s tags', () => {
    const ultrapark = PROJECTS.find((project) => project.id === 'ultrapark');
    expect(testedWith(ultrapark)).toEqual(['Selenium']);
  });

  it('shows Selenium for the laundry platform too', () => {
    const laundry = PROJECTS.find((project) => project.id === 'laundry');
    expect(testedWith(laundry)).toEqual(['Selenium']);
    expect(toolUsage('Selenium').label).toBe('Used in 2 of 6 projects');
  });

  it('is empty when a project has no testing tool', () => {
    const lokalist = PROJECTS.find((project) => project.id === 'lokalist');
    expect(testedWith(lokalist)).toEqual([]);
  });
});

describe('currentScreen', () => {
  const portfolio = PROJECTS.find((project) => project.id === 'portfolio');

  it('opens the portfolio on its newest version', () => {
    expect(currentScreen(portfolio).id).toBe('v3');
  });

  it('shows the version that was picked', () => {
    expect(currentScreen(portfolio, 'v1').id).toBe('v1');
  });

  it('falls back when the picked screen belongs to another project', () => {
    expect(currentScreen(portfolio, 'search').id).toBe('v3');
  });

  it('starts at the first screen when a project names none to open on', () => {
    expect(currentScreen({ screens: [{ id: 'search' }, { id: 'map' }] }).id).toBe('search');
  });

  it('is empty for a project with a single picture', () => {
    expect(currentScreen({ id: 'pma' })).toBeNull();
  });
});

describe('content', () => {
  it('has a picture set for every screen a project lists', () => {
    for (const project of PROJECTS.filter((item) => item.screens)) {
      expect(Object.keys(PROJECT_IMAGES[project.id].screens)).toEqual(project.screens.map((screen) => screen.id));
    }
  });

  it('keeps the six projects in their V2 order with unique ids', () => {
    expect(titles(PROJECTS)).toEqual(['kinsenas', 'lokalist', 'portfolio', 'laundry', 'pma', 'ultrapark']);
  });

  it('keeps all 19 tools from the V2 stack and adds TypeScript', () => {
    const tools = TOOL_GROUPS.flatMap((group) => group.tools);
    expect(tools).toContain('TypeScript');
    expect(tools.filter((tool) => tool !== 'TypeScript')).toHaveLength(19);
  });
});

describe('toolUsage', () => {
  it('counts the projects that use a tool', () => {
    const usage = toolUsage('MySQL');
    expect(usage.label).toBe('Used in 4 of 6 projects');
    expect(titles(usage.projects)).toEqual(['lokalist', 'laundry', 'pma', 'ultrapark']);
  });

  it('shows the certificate for a tool with no project but a certification', () => {
    const usage = toolUsage('Postman');
    expect(usage.label).toBe('Certified: Postman API Fundamentals Student Expert');
    expect(usage.projects).toEqual([]);
    expect(ACHIEVEMENTS.certifications.map((item) => item.title)).toContain('Postman API Fundamentals Student Expert');
  });

  it('gives no count for a tool no project lists, only its group note', () => {
    const usage = toolUsage('Playwright');
    expect(usage.label).toBeNull();
    expect(usage.projects).toEqual([]);
    expect(usage.note).toBe('Quality checks and API testing');
  });
});

describe('activityLevel', () => {
  it('keeps the V2 thresholds', () => {
    expect(activityLevel(0, 10)).toBe(0);
    expect(activityLevel(2, 10)).toBe(1);
    expect(activityLevel(4, 10)).toBe(2);
    expect(activityLevel(7, 10)).toBe(3);
    expect(activityLevel(10, 10)).toBe(4);
  });

  it('is empty when there is no maximum', () => {
    expect(activityLevel(3, 0)).toBe(0);
  });
});

describe('achievements', () => {
  it('keeps both competitions and all four certifications', () => {
    expect(ACHIEVEMENTS.competitions).toHaveLength(2);
    expect(ACHIEVEMENTS.certifications.map((item) => item.issuer)).toEqual(['Accenture', 'Canva', 'Postman', 'freeCodeCamp']);
  });
});
