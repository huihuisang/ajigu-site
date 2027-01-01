# MacSpacey release votes

The ten product landing pages share one browser-local vote. The Worker accepts a random UUID from the studio origin and stores its SHA-256 digest in D1. Retries use the same UUID. The total measures browser profiles, not verified people. Clearing storage, using another device or automated submissions can inflate it.

From this directory, query the private total with an authenticated Cloudflare account.

```sh
npx wrangler d1 execute macspacey-release-votes --remote --command "SELECT COUNT(*) AS unique_browsers FROM release_votes"
```

The Worker has no public results endpoint. Apply schema.sql before the first Worker deployment. Deploy the Worker before enabling the client. To validate the UI after a site build, run `node tests/macspacey-release-vote.mjs` at the repository root with the same build directory. It intercepts submissions locally.
