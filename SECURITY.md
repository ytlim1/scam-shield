# Scam Shield security policy

## Reporting a concern

If you find a security weakness in Scam Shield, please report it privately. This includes suspected tampering with a listed website or emergency number.

1. Sign in to GitHub and open [Scam Shield security advisories](https://github.com/ytlim1/scam-shield/security/advisories).
2. If you see **Report a vulnerability**, select it to send a private report.
3. Describe the affected version and page or component, what you observed, when it happened and the possible impact. Use a short, redacted example with invented data.

Never send passwords, access tokens, personal or financial details, real victim messages, emergency records or private links. GitHub associates your account with the report. Keep details private while the maintainer reviews the concern and coordinates disclosure with you.

If you cannot use the private reporting option, keep your evidence secure. You may open a public issue solely to request a private contact method. Do not include vulnerability details, affected URLs, screenshots, attachments or evidence.

Use [GitHub Issues](https://github.com/ytlim1/scam-shield/issues) only for non-sensitive feedback, such as a routine correction or suggestion.

Scam Shield is independently maintained. We aim to acknowledge security reports within three working days and provide an initial assessment within seven working days, where practicable. Response and resolution times are not guaranteed.

This channel is for security weaknesses in Scam Shield. If you need urgent help with a scam, contact your bank or the appropriate authority directly.

Maintainers should limit access to the owner and authorised reviewers, minimise copies, record triage and decisions privately, and agree retention and disposal with the owner. Public security advisories are issued where appropriate, following owner review and approval. Do not publish operational exploitation details.

## Supported baseline and threat model

The supported reference is v1.0.0 at bcf7455eee4f3a17b46491396a569d8f031cc4a3. Preserve the tag and history. No security certification or ongoing support schedule is implied. See [Project status](PROJECT-STATUS.md) for findings and [Architecture](ARCHITECTURE.md) for flows.

| Asset and component | Threat | Current safeguard and remaining limit |
|---|---|---|
| Pasted evidence in js/url-engine.js, js/message-engine.js and js/investigation-engine.js | Untrusted text, misleading results or unintended disclosure | Local bounded checks, text rendering and investigation CSP. Heuristics cannot establish safety or reveal unseen targets. |
| directory.html, js/emergency.js and data/ | Stale or substituted websites and numbers | Date, reference and action checks. Shared distribution cannot prove ownership. Both directory approvals remain pending. |
| js/analytics.js, js/external-tools.js and js/ai-investigation.js | Consent loss or accidental evidence sharing | Restricted Home request and user-reviewed copying. Failed storage writes and external clipboard handling remain risks. |
| service-worker.js, js/update.js and cached assets | Altered or outdated resources persisting offline | Scoped allowlist and installation before cleanup. No independent digest check. |
| GitHub account, repository and Pages | Unauthorised source, tag or deployment changes | Local Git comparison is available. Remote controls and deployed bytes remain unverified. |

## Application and privacy commitments

Treat all user and external data as untrusted. Use safe text rendering, validate destinations and never navigate automatically to suspect URLs or execute retrieved suspect content. Preserve HTTPS, local operation, offline assistance and uncertainty warnings. No unapproved services, remote scripts or mandatory accounts.

Preserve Australia (AU), Malaysia (MY), English (en), Traditional Chinese (zh-Hant), Simplified Chinese (zh-Hans) and Bahasa Melayu (ms). Verify contacts against authoritative sources, record evidence and dates, flag conflicts and require explicit owner approval before deploying emergency contact changes.

GoatCounter Home statistics must remain off by default, voluntary and withdrawable. Respect GPC and DNT. No tracking cookies, persistent visitor IDs, offline event queues or analytics interference with core functions. Never transmit investigation or emergency evidence automatically. Exclude original query parameters, fragments and referrers from analytics. Keep external transfer under informed user control. Expansion requires approval.

## Repository and release requirements

These are governance requirements and planned checks. Actual enforcement awaits [Stage 7A](ROADMAP.md).

- Review account authentication and recovery, least-privilege access, collaborators, branch and tag protections, review rules, Actions permissions and Pages deployment source. Protect credentials and report unexplained changes privately.
- Work on separate branches and obtain owner review through pull requests. Never commit directly to main. No unapproved merge, force-push, branch deletion, tag change, publication or deployment.
- Preserve approved source and independently protected SHA-256 reference records. Compare the release inventory and deployed bytes, record missing or unexpected files and resolve discrepancies before acceptance. Include HTML, scripts, styles, contact data, manifest, worker, guides and assets. Monitor for drift after approval.
- Treat same-origin metadata and hashes as insufficient on their own if distribution is compromised. Wider CSP, SRI and installation-time integrity enforcement are pending evaluations. See [Testing](TESTING.md).

## Incident response and recovery principles

1. Record timestamps, release identifiers and redacted observations privately. Distinguish suspected from verified impact. Notify the owner through a confirmed secure route.
2. Pause release activity. Assess source, access, served files, contacts, privacy exposure and cached copies. Preserve evidence. Coordinate containment and any access or credential changes with the owner.
3. Identify an independently verified known-good release. Obtain explicit owner authority for recovery, user communications and deployment. Preserve historical tags and the last working cache until a replacement is prepared successfully.
4. Compare restored production bytes and validate official contacts, consent, offline use, reconnect and updates on both fresh and previously installed clients. A server rollback alone does not demonstrate installed-client recovery.
5. Record residual exposure, follow-up monitoring and owner sign-off. Detailed response procedures and rehearsal remain pending.
