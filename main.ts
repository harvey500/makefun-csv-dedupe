// Writes the judged program (a short main.mjs CSV deduper) to
// /output/entry.txt. The program itself: one read, one split, a Set
// of whole lines for first-occurrence dedupe, one join, one write.
import { writeFileSync, mkdirSync } from 'node:fs';

const program = `import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Read the one CSV case the grader drops in /input.
const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line

// Header goes out once, unchanged; data rows keep their first
// occurrence only, compared as whole lines, order preserved.
const [header, ...rows] = lines;
const seen = new Set();
const kept = rows.filter((row) => !seen.has(row) && seen.add(row));

writeFileSync('/output/' + name.slice(0, -3) + '.out',
  [header, ...kept].join('\\n') + '\\n');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
