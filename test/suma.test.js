import { test } from 'node:test';
import assert from 'node:assert/strict';
import { suma, esPar } from '../src/suma.js';

test('suma dos números positivos', () => {
  assert.equal(suma(2, 3), 5);
});

test('suma con número negativo', () => {
  assert.equal(suma(-4, 1), -3);
});

test('esPar detecta números pares', () => {
  assert.equal(esPar(4), true);
  assert.equal(esPar(7), false);
});
