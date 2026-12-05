# hexrut Network Intelligence

## Product scope

A web-based network inventory, discovery, security-audit and monitoring console for assets the operator owns or is explicitly authorised to assess.

## Current implementation

- Phase 1 dashboard shell at `/network-intelligence`.
- Responsive dark UI aligned with the existing hexrut visual language.
- Overview cards, sample asset inventory, activity feed, quick actions and scope-preview modal.
- All visible inventory and metric values are illustrative demo data. No network probes are executed by this page.

## Existing platform

- Next.js 15 / React 19
- Cloudflare Workers via OpenNext
- Cloudflare D1 for persistent data
- Existing repository: `zapapakos/hexrut`
- Feature branch: `feat/hexrut-network-intelligence`

## Planned architecture

1. Web UI: Next.js route and authenticated operator interface.
2. API: server-side route handlers validate identity, scope and scan policy.
3. Asset registry: D1 tables for networks, hosts, ownership/authorisation records and scan jobs.
4. Scanner worker: isolated worker/agent running approved, rate-limited discovery and port checks. The public web request must never execute arbitrary shell commands.
5. Monitor: scheduled health checks for registered assets, with retention limits.
6. Audit trail: append-only record of operator, target, scope, action, timestamps and outcome.

## Safety controls required before active scanning

- Require authentication and role checks on every scan endpoint.
- Require explicit asset registration and ownership/authorisation attestation.
- Accept only validated private or explicitly verified public ranges.
- Reject loopback, link-local, multicast, metadata-service and out-of-scope destinations.
- Enforce strict CIDR size limits, port allowlists, concurrency and rate limits.
- Prevent arbitrary command arguments and shell interpolation.
- Store scan output with retention limits and redact sensitive banners where appropriate.
- Provide a kill switch and immutable audit events.

## Delivery phases

- Phase 1: dashboard shell and navigation (implemented as demo UI).
- Phase 2: authenticated asset registry and D1 migrations.
- Phase 3: bounded IP discovery for registered private networks.
- Phase 4: allowlisted TCP port checks for registered assets.
- Phase 5: passive/configuration-oriented security findings and reporting.
- Phase 6: scheduled uptime checks and scan history.
- Phase 7: operational hardening, tests and deployment.

## Important deployment note

The Cloudflare Worker dashboard is the control plane, not the network scanner itself. A scanner that needs access to a user's LAN must run on an authorised local agent or an appropriately network-connected host. A public Cloudflare Worker cannot directly discover devices on a private LAN behind the user's router.
