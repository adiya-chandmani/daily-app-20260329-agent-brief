import assert from 'node:assert/strict';
import { generateBrief, scopeCutsFromComplexity, scoreTrend, toMarkdown } from '../src/app.js';

const brief = generateBrief({
  audience: 'indie hackers',
  pain: 'unclear automation ideas',
  inputs: 'goal and constraints',
  output: 'MVP brief',
  tone: 'practical',
  complexity: 'high'
});

assert.match(brief.goal, /indie hackers/);
assert.equal(scopeCutsFromComplexity('high').length, 3);
assert.ok(scoreTrend({ momentum: 8, buildability: 8, differentiation: 7 }) > scoreTrend({ momentum: 8, buildability: 4, differentiation: 4 }));
assert.match(toMarkdown(brief), /# One-Day AI Workflow App Brief/);
assert.match(toMarkdown(brief), /Scope Cuts/);

console.log('All tests passed');
