import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import '@pigeon/frontend-check/test'

test('指令接線', () => {
  const {scripts} = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)))
  assert.equal(scripts['check:frontend'], 'node scripts/frontend-check.mjs')
  assert.equal(scripts['fix:frontend'], 'node scripts/frontend-check.mjs --fix')
  assert.equal(scripts['check:frontend:all'], 'node scripts/frontend-check.mjs --all')
})
