/// <reference types="node" />
// @vitest-environment node
// frontend/src/tests/millora12_m09.test.ts
import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const filePath = resolve(dirname(fileURLToPath(import.meta.url)), '../../../docs/UX_ANALISI.md');
const content = readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);

const section6Index = lines.findIndex((line) => line.startsWith('## 6.'));
const section6Lines = section6Index === -1 ? [] : lines.slice(section6Index + 1);

function tableRows(body: string[]): string[][] {
  return body
    .filter((line) => line.startsWith('|'))
    .map((line) =>
      line
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cell.trim())
    );
}

describe('UX_ANALISI.md: comparació amb una competidora', () => {
  test('té sis seccions de segon nivell i la sisena és la comparació', () => {
    const h2Lines = lines.filter((line) => line.startsWith('## '));
    expect(h2Lines).toHaveLength(6);
    expect(h2Lines[5]).toMatch(/^## 6\. Comparació amb /);
  });

  test('la secció 6 té una taula Criteri de tres columnes amb quatre files plenes com a mínim', () => {
    const rows = tableRows(section6Lines);
    expect(rows.length).toBeGreaterThanOrEqual(6);
    expect(rows[0]).toHaveLength(3);
    expect(rows[0][0]).toBe('Criteri');

    expect(rows[1]).toHaveLength(3);
    rows[1].forEach((cell) => {
      expect(cell).toMatch(/^:?-{3,}:?$/);
    });

    const dataRows = rows.slice(2);
    expect(dataRows.length).toBeGreaterThanOrEqual(4);
    dataRows.forEach((row) => {
      expect(row).toHaveLength(3);
      row.forEach((cell) => {
        expect(cell.length).toBeGreaterThan(0);
      });
    });
  });

  test('la secció 6 acaba amb una conclusió argumentada', () => {
    const conclusionLine = section6Lines.find((line) => line.startsWith('**Conclusió:**'));
    expect(conclusionLine).toBeDefined();
    const conclusionText = conclusionLine!.replace(/^\*\*Conclusió:\*\*/, '').trim();
    expect(conclusionText.length).toBeGreaterThanOrEqual(40);
  });
});