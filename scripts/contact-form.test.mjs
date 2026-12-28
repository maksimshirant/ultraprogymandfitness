import assert from 'node:assert/strict';
import test from 'node:test';
import { sendForm } from '../src/shared/api/forms.ts';

const endpoint = 'https://form.invalid/submit';
const payload = {
  name: 'Тест',
  phone: '+7 (999) 000-00-00',
  topic: 'Пробное посещение',
  topicValue: 'free_trial',
  message: 'Тест',
  consentToPrivacy: true,
  pageUrl: '/trainers',
  submittedAt: '2026-01-01T00:00:00.000Z',
  source: 'modal',
};
const json = (body, status = 200) =>
  new Response(body, { status, headers: { 'Content-Type': 'application/json' } });

const cases = [
  ['ok confirmation', () => json('{"ok":true}'), true],
  ['legacy success confirmation', () => json('{"success":true}', 202), true],
  ['empty 2xx', () => new Response(null, { status: 204 }), false],
  ['malformed JSON', () => json('{'), false],
  ['empty JSON object', () => json('{}'), false],
  ['JSON null', () => json('null'), false],
  ['wrong flag type', () => json('{"ok":"true"}'), false],
  ['conflicting flags', () => json('{"ok":true,"success":false}'), false],
  ['non-JSON 2xx', () => new Response('OK'), false],
  ['HTTP failure despite success flag', () => json('{"ok":true}', 500), false],
  ['lost response', () => { throw new TypeError('Network error'); }, false],
];
for (const [label, makeResponse, ok] of cases) {
  test(label, async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', makeResponse);
    const result = await sendForm(payload, endpoint);
    assert.equal(result.ok, ok);
    assert.equal(fetch.mock.callCount(), 1);
    const [url, options] = fetch.mock.calls[0].arguments;
    assert.equal(url, endpoint);
    assert.equal(options.method, 'POST');
    assert.deepEqual(JSON.parse(options.body), payload);
    if (!ok) {
      assert.match(result.message, /Не удалось/);
      if (label !== 'HTTP failure despite success flag') {
        assert.match(result.message, /подтвердить/);
      }
    }
  });
}
