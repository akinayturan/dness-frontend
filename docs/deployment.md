# Linux deployment reference

Inspected reference: `pearsonhousing/pearsonhousing-website/.gitea/workflows/deploy.yml`.

Pearson deploys on version tags using the `robinsoft` Gitea runner. It builds Next.js with `output: 'standalone'`, copies `public` and `.next/static` into `.next/standalone`, then streams that directory over SSH into `deploy-app frontend VERSION frontend` under the application's Linux user.

Dness also emits a standalone build, but does not yet have an approved Linux application user, domain, port assignment or `deploy-app` target. The Pearson account and domains must not be reused for Dness. No deployment workflow or release tag is created in this theme phase.

## Prepare the standalone folder

```sh
npm ci
npm run build
```

`npm run build` runs `scripts/prepare-standalone.mjs` automatically after compilation, copying public files and static assets into the standalone release.

Run the standalone entry on the server using the assigned port and interface:

```sh
PORT=3015 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

Port 3015 is a local preview default; confirm the production port before configuring the existing reverse proxy. Use the server's existing process manager and `deploy-app` conventions after the Dness application account is provisioned. Keep static assets with each release. Verify the homepage, catalog, direct product URLs and image routes after publication.

The CI workflow builds and typechecks only. It does not run deployment commands or alter the server. Backend, admin and iyzico setup are separate phases.

The first CI run confirmed that this runner has no `npm` command. The workflow therefore uses Bun with the committed `bun.lock` and `bun --bun run` commands, consistent with Pearson.
