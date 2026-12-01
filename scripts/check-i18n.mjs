import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesDir = path.resolve(__dirname, '../src/shared/locales');

const en = JSON.parse(fs.readFileSync(path.join(localesDir, 'en.json'), 'utf8'));
const ar = JSON.parse(fs.readFileSync(path.join(localesDir, 'ar.json'), 'utf8'));

function collectKeys(obj, prefix = '') {
  const keys = new Set();
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      for (const child of collectKeys(v, next)) keys.add(child);
    } else {
      keys.add(next);
    }
  }
  return keys;
}

const enKeys = collectKeys(en);
const arKeys = collectKeys(ar);

const missingInAr = [...enKeys].filter((k) => !arKeys.has(k));
const missingInEn = [...arKeys].filter((k) => !enKeys.has(k));

if (missingInAr.length || missingInEn.length) {
  if (missingInAr.length) console.error('Missing in ar.json:', missingInAr);
  if (missingInEn.length) console.error('Missing in en.json:', missingInEn);
  process.exit(1);
}

console.log(`i18n parity check passed (${enKeys.size} keys in en.json and ar.json).`);

