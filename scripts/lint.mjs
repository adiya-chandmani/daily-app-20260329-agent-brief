import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const files = ['index.html', 'src/app.js', 'src/main.js', 'src/styles.css'];
for (const file of files) {
  const text = readFileSync(resolve(process.cwd(), file), 'utf8');
  if (!text.trim()) {
    throw new Error(`${file} is empty`);
  }
}
console.log('Lint passed: basic file presence/content checks');
