import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
// Scan meal source and tests only; never open credential-bearing files.
const paths = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', 'lib/meals', 'tests/meals', 'app/api/meals', 'app/apps/meals', 'components/meals', 'scripts/meal*']).toString().split('\0').filter(Boolean);
const pattern = /(?:AKIA|ASIA)[0-9A-Z]{16}|ghp_[A-Za-z0-9]{25,}|-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----/;
for (const p of paths) if (pattern.test(readFileSync(p, 'utf8'))) throw new Error(`Possible secret in ${p}`);
console.log(`Meal source secret patterns: ${paths.length} files checked`);
