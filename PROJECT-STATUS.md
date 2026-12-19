# Scam Shield project status

**The project owner accepted the Stage 6G.7 closeout documentation on 19 December 2026.** All Codex transition preparation and operational readiness requirements have been satisfied. Formal transition completion is conditional on successful integration of this update and verification of the resulting GitHub Pages deployment. Stage 7A has not commenced and requires separate owner authorisation.

Stage 6G.6 is complete. The owner accepted HD01–HD14, CP01–CP12, PR01–PR12 and MG01–MG14, all PASS.

Scam Shield provides free, privacy-first help recognising, investigating and responding to scams.

## Release and transition evidence

- Repository [ytlim1/scam-shield](https://github.com/ytlim1/scam-shield) serves the [production PWA](https://ytlim1.github.io/scam-shield/) through GitHub Pages.
- Stable v1.0.0 remains at `bcf7455eee4f3a17b46491396a569d8f031cc4a3`. The historical pre-merge baseline `2254375` added only AGENTS.md.
- On 19 December 2026, [PR #11](https://github.com/ytlim1/scam-shield/pull/11) merged handover commit `9550d3f` into main. The verified integration baseline is `e5d67ad28d3a10beafbea98bd40ae37b8a6d85ff`. The merge added five documents. Application source remains unchanged from v1.0.0.
- [GitHub Pages run 50468448518](https://github.com/ytlim1/scam-shield/actions/runs/50468448518) succeeded for `e5d67ad`. Limited production smoke checks SM01–SM10 all passed during Stage 6G.6.R4.2, including public access to all five documents in Markdown and HTML.
- Stage 6G.5 is complete. The read-only audit dated 19 December 2026 was exported for independent review in ChatGPT and accepted by the owner. This establishes a local static baseline. It does not certify security or establish deployed file equivalence.
- Historical manual acceptance is separate from the audit. README.md describes manual procedures. No historical device results or pass counts are inferred here. See [Testing](TESTING.md) for the actual audit checks.

## Operating model

[AGENTS.md](AGENTS.md) governs agent work.

- **Project owner (Why Tee Lim)** sets direction, approves scope, authorises implementation, tests on devices and approves merges, deployments, releases and final acceptance.
- **ChatGPT** plans work, defines requirements, assesses risks and independently reviews submitted evidence.
- **Codex** inspects the repository, implements authorised changes, performs technical tests and authorised Git operations, and reports evidence.

Requirements → owner approval → development branch → implementation → testing → independent review → owner merge approval → deployment verification → final acceptance.

## Stable capabilities and limits

The release supports Australia (AU) and Malaysia (MY), English (en), Traditional Chinese (zh-Hant), Simplified Chinese (zh-Hans) and Bahasa Melayu (ms). It offers local message and URL checks, optional reviewed external and AI tools, 51 directory organisations, seven emergency scenarios per country, preferences, installation, offline resources, multilingual guides and optional Home statistics. The limited smoke checks covered selected live behaviour. Comprehensive device acceptance remains outstanding.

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

The owner-accepted sequence after independent review is [7A production trust and integrity → 7B contact governance → 7C automated regression testing → 7D browser and PWA hardening → 7E investigation accuracy → 7F security-hardened release](ROADMAP.md). No stage implementation or future version is authorised here.

Pending owner decisions include repository protections, independent baseline custody and monitoring, private disclosure channel, formal approval of both draft directories, expired source-link policy, emergency changes, testing dependencies, brand references, architecture or analytics changes, release version and deployment.

Outstanding verification includes account and repository protection assessment, independent production SHA-256 verification, response headers, official contact re-verification, translation accuracy, PDF review, controlled investigation accuracy evaluation, live network and consent behaviour including failed withdrawal, preference failures, browser rendering, clipboard behaviour, installation, offline use, updates and recovery on Windows Chrome and iPhone Safari. No tracked automated suite was found.
