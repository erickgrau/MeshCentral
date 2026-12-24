# Beacon remote engine context

Source baseline: upstream release 1.3.2, commit 01f2d97fd818bbc7c7bb61a0d93c580e8eb10ba4.
Existing fork: erickgrau/MeshCentral. Local branch: Dev_Erick-beacon-remote-foundation.
Existing fork master is preserved. Production relay: Railway service beacon-remote (Dockerfile + beacon-prod/config.json), hostname remote.beacon.chieos.com, state volume at /state.

Node.js server with Handlebars views, native endpoint helpers in separate upstream
projects. package-lock.json pins server dependencies. Beacon tooling at
../branches/Beacon-remote-pilot-20261222/tools/remote-pilot builds this checkout with
Docker. See that README for start, HTTPS smoke check and stop commands.

First copy increment touches login welcome text and classic/new console labels and recording-player labels. The mobile template is regression-checked unchanged.
It does not change protocol IDs, authentication, permissions, agent binaries, or updates.
Still pending: full source/asset/installer branding, translated/generated views, owned
helper builds, Stiki sessions, Beacon device record integration, real OS acceptance.

Feature source pointers: meshuser.js (operator commands), apprelays.js (relays),
amtmanager.js and mpsserver.js (hardware management), views/sharing*.handlebars
(sharing), views/player.handlebars (recordings), views/messenger.handlebars (chat),
views/agentinvite.handlebars (invitations). Read implementation before claiming parity.

Validation: npm ci --ignore-scripts; node --test tests/beacon-branding.test.cjs;
source-built Docker pilot + HTTPS check. Full product tests and visual acceptance
remain separate. Required upstream LICENSE remains in the source and Docker build.
