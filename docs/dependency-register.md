# Dependency screening register

Every dependency and vendor this project uses, screened against the BDS
movement's
[consumer boycott priority targets](https://bdsmovement.net/Guide-to-BDS-Boycott)
and its
[No Tech for Oppression, Apartheid or Genocide campaign](https://bdsmovement.net/no-tech-oppression-apartheid-or-genocide)
(ADR-0002 (in the vault)). A PR
that adds a dependency or vendor adds its row.

Last checked against both lists on 2026-10-28.

| Dependency or vendor | Used for | Maintainer | On a list? | Decision |
|---|---|---|---|---|
| GitHub (repository, Actions, Dependabot, Projects) | Hosting the repository, CI, dependency updates and the project board | Microsoft | Yes | Free tier, industry standard, no viable alternative: allowed under the free-tool exception. Nothing is paid. |
| pnpm | Installing packages and running scripts | pnpm project (independent open source) | No | Allowed |
| Vitest | Running unit tests | VoidZero Inc. | No | Allowed |
| Biome | Linting and formatting | Biome project (independent open source) | No | Allowed |
| TypeScript (`tsc`) | Type checking | Microsoft | Yes | Free, dev-only, no maintained non-Microsoft JavaScript type checker: allowed under the free-tool exception. |
| Eleventy | Building the site's static pages | Eleventy project (independent open source) | No | Allowed |
| linkedom | Parsing built pages in unit tests | Andrea Giammarchi (independent open source) | No | Allowed. Dev only. |
| Bricolage Grotesque (OFL-1.1) | The heading typeface, self-hosted | Mathieu Triay | No | Allowed |
| Atkinson Hyperlegible Next (OFL-1.1) | The body typeface, self-hosted | Braille Institute of America | No | Allowed |
| axe-core | Automated accessibility checks | Deque Systems | No | Allowed |
| WebdriverIO | Running end-to-end tests in a browser | OpenJS Foundation | No | Allowed. Chosen over Playwright, whose maintainer Microsoft is a consumer boycott target. |
| Chrome and ChromeDriver | A target browser in the end-to-end tests, so the site is checked in the browser most visitors use | Google | Yes | Google is a No Tech for Apartheid target (Project Nimbus). Free, test-only and never used as a tool: dropping it would leave most visitors' browser untested, so it's allowed under the free-tool exception. |
| OpenTofu | Managing the zone's DNS and settings as code | OpenTofu project (Linux Foundation) | No | Allowed. Chosen over Terraform, whose owner IBM is a No Tech for Apartheid target. |
| Cloudflare (hosting, DNS, R2) | Hosting the Worker, DNS and the infrastructure state bucket | Cloudflare, Inc. | No | Allowed |
| wrangler | Deploying and previewing the Worker | Cloudflare, Inc. | No | Allowed |
