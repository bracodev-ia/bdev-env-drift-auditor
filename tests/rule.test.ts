import { readFileSync } from 'fs';
import { parse } from 'yaml';

const RULE_PATH = './RULE.md';
const EVALS_PATH = './evals/evals.json';

describe('bdev-env-drift-auditor', () => {
  let ruleContent: string;

  beforeAll(() => {
    ruleContent = readFileSync(RULE_PATH, 'utf-8');
  });

  test('RULE.md has valid frontmatter with name starting with bdev-', () => {
    const frontmatter = ruleContent.match(/^---\n([\s\S]*?)\n---/);
    expect(frontmatter).not.toBeNull();

    const parsed = parse(frontmatter![1]);
    expect(parsed.name).toMatch(/^bdev-/);
  });

  test('RULE.md has version in frontmatter', () => {
    const frontmatter = ruleContent.match(/^---\n([\s\S]*?)\n---/);
    const parsed = parse(frontmatter![1]);
    expect(parsed.version).toMatch(/^\d+\.\d+\.\d+$/);
  });

  test('RULE.md has description with WHAT and trigger', () => {
    const frontmatter = ruleContent.match(/^---\n([\s\S]*?)\n---/);
    const parsed = parse(frontmatter![1]);
    expect(parsed.description).toBeDefined();
    expect(parsed.trigger).toBeDefined();
  });

  test('RULE.md has Enforement section', () => {
    expect(ruleContent).toContain('### Enforcement');
    expect(ruleContent).toContain('process.env');
    expect(ruleContent).toContain('.env.example');
  });

  test('evals/evals.json exists and has valid structure', () => {
    const evalsContent = readFileSync(EVALS_PATH, 'utf-8');
    const evals = JSON.parse(evalsContent);

    expect(evals.evals).toBeDefined();
    expect(Array.isArray(evals.evals)).toBe(true);
    expect(evals.evals.length).toBeGreaterThan(0);
  });

  test('each eval has id, prompt, should_trigger, and assertions', () => {
    const evalsContent = readFileSync(EVALS_PATH, 'utf-8');
    const evals = JSON.parse(evalsContent);

    evals.evals.forEach((evalScenario: any) => {
      expect(evalScenario.id).toBeDefined();
      expect(evalScenario.prompt).toBeDefined();
      expect(evalScenario.should_trigger).toBeDefined();
      expect(evalScenario.assertions).toBeDefined();
    });
  });
});