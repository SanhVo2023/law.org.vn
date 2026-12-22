import assert from 'node:assert/strict'
import test from 'node:test'
import { parseContact, matterTypes, isAutomatedContact } from '../src/lib/contact.ts'

const valid = { name: 'Local visitor', email: 'visitor@example.invalid', message: 'Local question' }
test('preserves both language preferences and supported matter types', () => {
  for (const language of ['vi', 'en']) for (const matterType of matterTypes) {
    assert.deepEqual(parseContact({ ...valid, name: ' Local visitor ', phone: ' 0900000000 ', language, matterType }),
      { ...valid, phone: '0900000000', language, matterType })
  }
})
test('keeps the existing language and matter defaults', () => {
  assert.deepEqual(parseContact(valid), { ...valid, phone: undefined, language: 'vi', matterType: 'other' })
})
test('rejects malformed bodies, non-text fields, and blank required values', () => {
  for (const input of [null, [], 'text', { ...valid, name: {} }, { ...valid, name: ' ' },
    { ...valid, message: '' }, { ...valid, phone: 123 }, { ...valid, email: 'invalid' }]) {
    assert.equal(parseContact(input), null)
  }
})
test('retains email requirement and rejects unsupported language or matter', () => {
  for (const input of [{ ...valid, email: '', phone: '0900000000' }, { ...valid, language: 'xx' }, { ...valid, matterType: 'unknown' }]) {
    assert.equal(parseContact(input), null)
  }
})
test('enforces existing input length limits', () => {
  for (const [key, max] of [['name', 200], ['email', 200], ['message', 5000], ['phone', 40]]) {
    assert.equal(parseContact({ ...valid, [key]: key === 'email' ? 'x'.repeat(max) + '@example.invalid' : 'x'.repeat(max + 1) }), null)
  }
  assert.ok(parseContact({ ...valid, name: 'x'.repeat(200), message: 'x'.repeat(5000), phone: '0'.repeat(40) }))
})
test('ignores the honeypot and too-fast submissions without changing parsing', () => {
  assert.equal(isAutomatedContact({ ...valid, company: 'Bot field' }), true)
  assert.equal(isAutomatedContact({ ...valid, elapsedMs: 100 }), true)
  assert.equal(isAutomatedContact({ ...valid, company: '', elapsedMs: 2500 }), false)
  assert.equal(isAutomatedContact({ ...valid, company: '  ' }), false)
  for (const input of [null, [], 'text', valid]) assert.equal(isAutomatedContact(input), false)
  assert.deepEqual(parseContact({ ...valid, company: '', elapsedMs: 4000 }), { ...valid, phone: undefined, language: 'vi', matterType: 'other' })
})
