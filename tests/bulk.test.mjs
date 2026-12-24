import assert from 'node:assert/strict';
import test from 'node:test';
import { parseCsv, buildMessages } from '../skills/heysteff-automate/scripts/bulk-send.mjs';

const options = { template: 'pedido', lang: 'es' };
test('cuenta cada destino una sola vez y conserva el orden', () => {
  const rows = parseCsv('to,param1, param2\nA, Ana,uno\nB,Ben,dos\n A ,Ana,uno\n,Sin,dato');
  const messages = buildMessages(rows, options);
  assert.deepEqual(messages.map(m => m.to), ['A', 'B']);
  assert.deepEqual(messages[0].template.body_params, ['Ana','uno']);
});

test('bloquea todo el lote si hay contenido distinto para un mismo destino', () => {
  assert.throws(() => buildMessages(parseCsv('to,param1\nA,Ana\nA,Otra'), options), /parámetros diferentes/);
});
