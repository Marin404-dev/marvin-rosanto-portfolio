import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS, PROJECTS, TOOL_GROUPS, activityLevel, projectsUsingTool, testedWith, toolMatchesTag, toolUsage } from './data.js';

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

  it('is empty when a project has no testing tool', () => {
    const lokalist = PROJECTS.find((project) => project.id === 'lokalist');
    expect(testedWith(lokalist)).toEqual([]);
  });
});

describe('content', () => {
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
