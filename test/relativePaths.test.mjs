import assert from 'node:assert/strict';
import test from 'node:test';
import makerjs from 'makerjs';
import svgpath from 'svgpath';
import { toRelativePaths } from '../src/lib/relativePaths.mts';

test('moving the first point moves every contour, including after a close', () => {
  const svg = '<path d="M 3 2 L 8 11 Z M 7 10 L 11 9 Z"/>';
  const result = toRelativePaths(svg);
  assert.equal(result, '<path d="M3 2l5 9z m4 8l4-1z"/>');
  const moved = result.match(/d="([^"]+)"/)[1].replace('M3 2', 'M13 22');
  const commands = [];
  svgpath(moved).abs().iterate(command => { commands.push(command); });
  assert.deepEqual(commands, [
    ['M', 13, 22], ['L', 18, 31], ['Z'],
    ['M', 17, 30], ['L', 21, 29], ['Z']
  ]);
});

test('separate character layers keep independent origins and attributes', () => {
  const svg = '<svg viewBox="0 0 40 50"><g id="svgGroup" fill-rule="evenodd">' +
    '<path d="M 8 5 A 7 5 0 0 1 17 15 z" id="0"/>' +
    '<path id="1" d="M 15 25 L 10 5 z" vector-effect="non-scaling-stroke"/></g></svg>';
  assert.equal(toRelativePaths(svg), svg
    .replace('M 8 5 A 7 5 0 0 1 17 15 z', 'M8 5a7 5 0 0 1 9 10z')
    .replace('M 15 25 L 10 5 z', 'M15 25l-5-20z'));
});

test('quadratic and cubic curves keep the precision of Maker.js output', () => {
  const svg = '<path d="M 1.001 3.003 Q 1.103 3.04 1.3 3.021 C 2.002 4.003 3 4 5 6 Z"/>';
  assert.equal(toRelativePaths(svg),
    '<path d="M1.001 3.003q0.102 0.037 0.299 0.018c0.702 0.982 1.7 0.979 3.7 2.979z"/>');
});

test('Maker.js circles mix absolute moves and relative arcs', () => {
  const svg = makerjs.exporter.toSVG(new makerjs.models.Ring(30, 10));
  const data = markup => markup.match(/ d="([^"]+)"/)[1];
  const result = toRelativePaths(svg);
  assert.equal(data(result).match(/[A-Z]/g).join(''), 'M');
  assert.equal(svgpath(data(result)).abs().toString(), svgpath(data(svg)).abs().toString());
});

test('leave empty or incomplete paths untouched', () => {
  for (const svg of ['', '<svg/>', '<path d=""/>', '<path d="M 0 0 Q 7"/>']) {
    assert.equal(toRelativePaths(svg), svg);
  }
});
