import { trendData, scoreTrend, generateBrief, toMarkdown } from './app.js';

const form = document.querySelector('#brief-form');
const trendList = document.querySelector('#trend-list');
const output = document.querySelector('#output');
const markdown = document.querySelector('#markdown');
const copyBtn = document.querySelector('#copy-btn');

function renderTrends() {
  const ranked = [...trendData].sort((a, b) => scoreTrend(b) - scoreTrend(a));
  trendList.innerHTML = ranked.map((trend, index) => `
    <article class="trend-card ${index === 0 ? 'top' : ''}">
      <div class="trend-header">
        <h3>${trend.name}</h3>
        <span>${scoreTrend(trend).toFixed(1)}/10 fit</span>
      </div>
      <p>${trend.whyNow}</p>
      <ul>
        <li>Momentum: ${trend.momentum}/10</li>
        <li>Buildability: ${trend.buildability}/10</li>
        <li>Differentiation: ${trend.differentiation}/10</li>
      </ul>
    </article>
  `).join('');
}

function renderBrief(data) {
  const brief = generateBrief(data);
  output.innerHTML = `
    <section>
      <h3>Goal</h3>
      <p>${brief.goal}</p>
    </section>
    <section>
      <h3>Core Features</h3>
      <ul>${brief.features.map((item) => `<li>${item}</li>`).join('')}</ul>
    </section>
    <section>
      <h3>Scope Cuts</h3>
      <ul>${brief.scopeCuts.map((item) => `<li>${item}</li>`).join('')}</ul>
    </section>
    <section>
      <h3>Pitch</h3>
      <p>${brief.pitch}</p>
    </section>
  `;
  markdown.value = toMarkdown(brief);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  renderBrief(data);
});

copyBtn.addEventListener('click', async () => {
  if (!markdown.value) return;
  await navigator.clipboard.writeText(markdown.value);
  copyBtn.textContent = 'Copied';
  setTimeout(() => {
    copyBtn.textContent = 'Copy markdown';
  }, 1200);
});

renderTrends();
renderBrief({
  audience: 'solo builders',
  pain: 'messy AI agent ideas',
  inputs: 'audience, pain point, desired inputs, output format, and complexity',
  output: 'a concise product brief with scope cuts',
  tone: 'clear, opinionated',
  complexity: 'medium'
});
