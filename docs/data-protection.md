# Data protection: record of processing

What personal data OneLoneRaven website processes, why, where it goes and how long it's
kept. Keep this current: a change that collects new data or adds a processor
updates it in the same PR.

## Processors

| Processor | What it receives | Purpose | Location |
|---|---|---|---|
| Cloudflare (hosting, Workers, Workers Analytics Engine) | Visitors' IP addresses and request details; request logs and metrics | Serving the site, protecting it from attacks, spotting problems with the site | Global edge network |

## Processing activities

| Data | Purpose | Lawful basis | Retention | Who can see it |
|---|---|---|---|---|
| Request logs and metrics: route template, method, status, duration, release and environment, plus the country and ray id in the logs, never the IP address, raw path or user-agent | Spotting and fixing problems with the site | Legitimate interests | Logs within the platform's few-day window; request metrics about three months in Analytics Engine | The owner |

## Gaps to settle

None recorded yet.

## Security measures

See the threat model (in the vault) and [privacy rules](privacy.md).
