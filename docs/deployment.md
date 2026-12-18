# Deployment reference

Dness emits a Next.js `standalone` build. The production Linux application user, domain, port assignment and reverse proxy target are not part of this theme phase.

## Prepare the standalone folder

```sh
npm ci
npm run build
```

`npm run build` runs `scripts/prepare-standalone.mjs` automatically after compilation, copying public files and static assets into the standalone release.

Run the standalone entry with the assigned port and interface:

```sh
PORT=3015 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

Port 3015 is a local preview default; confirm the production port before configuring the reverse proxy. Keep static assets with each release. Verify the homepage, catalog, direct product URLs and image routes after publication.

The CI workflow builds and typechecks only. It does not run deployment commands or alter the server. Backend, admin and iyzico setup are separate phases.

The workflow uses Bun with the committed `bun.lock` and `bun --bun run` commands.
