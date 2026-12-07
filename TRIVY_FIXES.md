# Trivy / image security notes (Tajir on Blockscout v2.13.0)

## Approach

- Image: `tajirchain/tajir-block-explorer`
- Base: stock upstream `Dockerfile` (Node **24.21.0** Alpine + **pnpm** 12.x)
- Do **not** copy yarn `deploy/security-overrides/*.tgz` from the legacy Tajir fork without a fresh scan — dependency graph and lockfile differ under pnpm

## CI

| Workflow | Purpose |
|---|---|
| `.github/workflows/trivy-image-scan.yml` | Build image on PRs to `devnet`, scan HIGH/CRITICAL, stage `scan-<sha>` on DockerHub |
| `.github/workflows/auto-tag.yml` | On merge to `devnet`/`testnet`/`mainnet`, promote staged image + git tags (`devnet-v*`, `testnet-v*`, `v*`) |
| `.github/workflows/require-version-label.yml` | Require `patch`/`minor`/`major` on PRs to `devnet` |
| `.github/workflows/require-source-branch.yml` | Enforce `devnet → testnet → mainnet` promotion order |

## Secrets required

- `DOCKER_USERNAME` / `DOCKER_PASSWORD` (DockerHub)
- `SLACK_WEBHOOK_URL` (optional failure notify)

## Residual CVEs

Re-run Trivy after each base-image / lockfile bump. Document remaining accepted findings here with CVE id, package, and reason.
