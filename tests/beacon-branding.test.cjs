// Beacon branding regression check. Chibitek, 2026-12-22.
// Run: node --test tests/beacon-branding.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const handlebars = require('handlebars');
const root = path.join(__dirname, '..');
for (const name of ['login', 'login2', 'default', 'default3', 'default-mobile', 'player']) {
  test(`${name}: template compiles and migrated copy stays branded`, () => {
    const source = fs.readFileSync(path.join(root, 'views', name + '.handlebars'), 'utf8');
    assert.doesNotThrow(() => handlebars.precompile(source));
    assert.doesNotMatch(source, /MeshCentral Version|MeshCentral Server Errors|Try the new MeshCentral UI/);
    if (name === 'login') {
      assert.match(source, /using Beacon remote support/);
      assert.doesNotMatch(source, /meshcommander\.com/);
    } else if (name === 'player') {
      for (const marker of ['MeshCentralMCNDX', 'MeshCentralMCREC', 'MeshCentralRelaySession']) {
        assert.ok(source.includes(marker), `Recording compatibility marker missing: ${marker}`);
      }
      assert.match(source, /Beacon Session Player/);
      assert.doesNotMatch(source, /MeshCentral Session Player|MeshCentral File Session/);
    } else if (name === 'default' || name === 'default3') {
      assert.match(source, /MeshCentralServerUpdate/);
      assert.match(source, /Beacon Remote Version/);
    }
  });
}
