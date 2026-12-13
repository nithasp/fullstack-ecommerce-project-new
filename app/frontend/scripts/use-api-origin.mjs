#!/usr/bin/env node
// Points the build at another API when API_ORIGIN is set. Vercel sets API_ORIGIN only for Preview
// builds of the develop branch (the -demo site), so production builds keep https://ntstore-api.proxystack.dev.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../src/environments/environment.production.ts', import.meta.url);
const PRODUCTION_ORIGIN = 'https://ntstore-api.proxystack.dev';

const origin = (process.env.API_ORIGIN ?? '').trim().replace(/\/+$/, '');

if (!origin) {
  console.log(`[use-api-origin] API_ORIGIN is not set; the API stays ${PRODUCTION_ORIGIN}`);
} else {
  if (!/^https?:\/\/[^/]+$/.test(origin)) {
    throw new Error(`[use-api-origin] API_ORIGIN must be an origin such as https://api.example.com, got "${origin}"`);
  }
  const source = readFileSync(FILE, 'utf8');
  if (!source.includes(PRODUCTION_ORIGIN)) {
    throw new Error(`[use-api-origin] ${PRODUCTION_ORIGIN} not found in ${FILE.pathname}`);
  }
  writeFileSync(FILE, source.replaceAll(PRODUCTION_ORIGIN, origin));
  console.log(`[use-api-origin] API calls go to ${origin}`);
}
