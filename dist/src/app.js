export const trendData = [
  {
    name: 'AI coding agents',
    momentum: 9,
    buildability: 6,
    differentiation: 5,
    whyNow: 'Product Hunt category momentum, GitHub trending agent harness chatter, and strong developer discussion.'
  },
  {
    name: 'Agentic workflow automation',
    momentum: 8,
    buildability: 8,
    differentiation: 7,
    whyNow: 'Blog coverage, Product Hunt automation buzz, and repeated enterprise workflow mentions across sources.'
  },
  {
    name: 'Open-source AI video generation',
    momentum: 8,
    buildability: 4,
    differentiation: 4,
    whyNow: 'GitHub trending and creator-tool discussion, but heavier model/runtime requirements.'
  }
];

export function scoreTrend(trend) {
  return trend.momentum * 0.45 + trend.buildability * 0.35 + trend.differentiation * 0.2;
}

export function scopeCutsFromComplexity(complexity) {
  const cuts = {
    low: [
      'No auth or database',
      'No external AI API integration',
      'Single-user local workflow only'
    ],
    medium: [
      'No collaboration or sharing links',
      'No background jobs or queues',
      'No export beyond plain text copy'
    ],
    high: [
      'No multi-agent orchestration engine',
      'No third-party integrations',
      'No analytics, billing, or team features'
    ]
  };
  return cuts[complexity] ?? cuts.medium;
}

export function generateBrief({ audience, pain, inputs, output, tone, complexity }) {
  const scopeCuts = scopeCutsFromComplexity(complexity);
  return {
    goal: `Help ${audience} turn ${pain} into a focused AI workflow app brief in under 10 minutes.`,
    features: [
      `Input capture for ${inputs}`,
      `AI-workflow-ready output as ${output}`,
      `${tone} positioning with a strict one-day MVP frame`
    ],
    scopeCuts,
    pitch: `${audience} are seeing more agentic workflow tools every week, but most ideas are too broad to ship. This app narrows the problem, chooses only the must-have pieces, and turns the idea into a shippable brief.`
  };
}

export function toMarkdown(brief) {
  return [
    `# One-Day AI Workflow App Brief`,
    '',
    `## Goal`,
    brief.goal,
    '',
    `## Core Features`,
    ...brief.features.map((feature) => `- ${feature}`),
    '',
    `## Scope Cuts`,
    ...brief.scopeCuts.map((item) => `- ${item}`),
    '',
    `## Pitch`,
    brief.pitch
  ].join('\n');
}
