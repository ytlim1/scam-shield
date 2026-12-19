# Scam Shield project status

**Stage 6G.6 — Handover documentation approved.** On 19 December 2026, the project owner accepted HD01–HD14 (all PASS). Stages 6G.6.R1 and 6G.6.R2 are complete. Repository integration is pending pull request review and merge. Stage 7A has not commenced and awaits separate owner authorisation.

Why Tee Lim retains approval of changes, releases and deployment. The objective is free, privacy-first help recognising, investigating and responding to scams.

## Release and transition evidence

- Repository [ytlim1/scam-shield](https://github.com/ytlim1/scam-shield) serves the [production PWA](https://ytlim1.github.io/scam-shield/) through GitHub Pages.
- Stable v1.0.0 points to bcf7455eee4f3a17b46491396a569d8f031cc4a3. Local main at 2254375f0bebed472f880c91b2f1d96058596d6a adds only AGENTS.md. The owner instructions are in place.
- Stage 6G.5 is complete. The read-only audit dated 19 December 2026 was exported for independent review in ChatGPT and accepted by the owner. This establishes a local static baseline. It does not certify security or establish deployed file equivalence.
- Historical manual acceptance is separate from the audit. README.md describes manual procedures. No historical device results or pass counts are inferred here. See [Testing](TESTING.md) for the actual audit checks.

## Stable capabilities and limits

The release supports Australia (AU) and Malaysia (MY), English (en), Traditional Chinese (zh-Hant), Simplified Chinese (zh-Hans) and Bahasa Melayu (ms). It offers local message and URL checks, optional reviewed external and AI tools, 51 directory organisations, seven emergency scenarios per country, preferences, installation, offline resources, multilingual guides and optional Home statistics. These are source-based capabilities. Live behaviour remains to be checked.

Analytics is off by default, voluntary and withdrawable. Preserve GPC and DNT, no tracking cookies or persistent IDs, no original query, fragment, investigation or emergency content in analytics, no offline queue and isolated failures.

Detection cannot prove safety, ownership, sender identity or live reputation. Hidden targets absent from text and redirects are unresolved. Brand matching lacks approved references. Message analysis checks up to 20 distinct URLs. Offline contacts may age, storage may be evicted and prompt masking can miss sensitive details.

## Accepted audit register

| ID | Severity | Finding |
|---|---|---|
| SEC-01 | High | No independently verifiable production file integrity baseline |
| SEC-02 | High | Contact authenticity depends on the integrity of the same application distribution |
| SEC-03 | Medium | Inconsistent Content Security Policy coverage |
| SEC-04 | Medium | Service worker can retain altered application resources without independent content verification |
| SEC-05 | Medium | Directory publication status is not enforced |
| SEC-06 | Medium | Verified brand detection is inactive |
| SEC-07 | Medium | No tracked automated security and regression test suite |
| SEC-08 | Low | Stable release cache identifier retains release-candidate wording |
| SEC-09 | Low | Directory verification-source action has different expiry enforcement |
| SEC-10 | Low | Privacy preference withdrawal can fail to persist |
| SEC-11 | Informational | No general Subresource Integrity implementation |
| SEC-12 | Informational | Manual clipboard and external AI disclosure risks |
| SEC-13 | Informational | Preference and translation logic is fragmented |

The original ratings total zero Critical, two High, five Medium, three Low and three Informational. High ratings reflect assurance gaps and potential consequences. No compromise or incorrect contact was established. SEC-10 is a conditional storage failure scenario, not a reproduced runtime failure.

## Independent review remediation priorities

These priorities guide scheduling. The original audit severities above remain unchanged. Implementation requires separate owner approval.

| Finding | Remediation priority |
|---|---|
| SEC-01 | Immediate action |
| SEC-02 | Immediate action |
| SEC-03 | Address after regression tests |
| SEC-04 | High priority |
| SEC-05 | Immediate investigation |
| SEC-06 | Future enhancement |
| SEC-07 | High priority |
| SEC-08 | Fix in the next planned release |
| SEC-09 | Review intended behaviour |
| SEC-10 | Medium priority |
| SEC-11 | Evaluate later |
| SEC-12 | Maintain clear warnings |
| SEC-13 | Defer refactoring |

## Priorities and open decisions

The owner-accepted sequence after independent review is [7A production trust → 7B contact governance → 7C regression testing → 7D browser and PWA hardening → 7E investigation accuracy → 7F release acceptance](ROADMAP.md). No stage implementation or future version is authorised here.

Pending owner decisions include repository protections, independent baseline custody and monitoring, private disclosure channel, formal approval of both draft directories, expired source-link policy, emergency changes, testing dependencies, brand references, architecture or analytics changes, release version and deployment.

Outstanding verification includes account and repository controls, production hashes and response headers, official contacts and translation accuracy, PDF review, detection accuracy, live network and consent behaviour including failed withdrawal, preference failures, browser rendering, clipboard behaviour, installation, offline use, updates and recovery on Windows Chrome and iPhone Safari. No tracked automated suite was found.
