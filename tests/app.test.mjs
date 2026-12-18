import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { fetchWeatherByCity, fetchWeatherByCoords, mapConditionCode } from '../js/api.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('index.html references existing css and js files', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="((?:css|js)\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(refs.length >= 5, 'Expected stylesheet and script references');
  for (const rel of refs) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing referenced asset: ${rel}`);
  }
});

test('mapConditionCode maps OpenWeatherMap condition IDs accurately', () => {
  assert.equal(mapConditionCode(200), 'thunderstorm');
  assert.equal(mapConditionCode(301), 'drizzle');
  assert.equal(mapConditionCode(502), 'rain');
  assert.equal(mapConditionCode(600), 'snow');
  assert.equal(mapConditionCode(741), 'mist');
  assert.equal(mapConditionCode(800), 'clear');
  assert.equal(mapConditionCode(803), 'clouds');
  assert.equal(mapConditionCode(999), 'clear');
});

test('fetchWeatherByCity and fetchWeatherByCoords validate inputs before network call', async () => {
  await assert.rejects(() => fetchWeatherByCity('', 'key'), /enter a city name/i);
  await assert.rejects(() => fetchWeatherByCity('Delhi', ''), /API key is missing/i);
  await assert.rejects(() => fetchWeatherByCoords(null, 77.2, 'key'), /coordinates are missing/i);
});
