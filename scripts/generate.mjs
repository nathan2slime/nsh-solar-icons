import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const source = dirname(require.resolve('@solar-icons/static/package.json'));
const icons = JSON.parse(readFileSync(join(source, 'dist/icons.json'), 'utf8'));
mkdirSync('vendor', { recursive: true });
writeFileSync('vendor/icons.json', JSON.stringify(icons) + '\n');
for (const file of ['LICENSE', 'LICENSE-THIRD-PARTY']) {
  const notice = readFileSync(join(source, file), 'utf8').replace(/[ \t\r]+$/gm, '');
  writeFileSync(join('vendor', file), notice.trimEnd() + '\n');
}
execFileSync('cargo', ['build', '--locked'], {
  env: { ...process.env, SOLAR_UPDATE_TS: '1' },
  stdio: 'inherit',
});
console.log(`Generated ${Object.keys(icons).length} icons.`);
