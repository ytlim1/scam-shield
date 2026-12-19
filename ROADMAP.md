# Scam Shield owner-accepted roadmap

Stage 6G.6 documents the plan. Each stage below is proposed work requiring separate owner authorisation. No future version, dependency, service, implementation or release is approved by this plan. See [Project status](PROJECT-STATUS.md), [Security](SECURITY.md) and [Testing](TESTING.md).

Preserve v1.0.0, Australia (AU), Malaysia (MY), English (en), Traditional Chinese (zh-Hant), Simplified Chinese (zh-Hans) and Bahasa Melayu (ms). Keep investigation local. Preserve opt-in, withdrawable Home analytics, GPC and DNT, no tracking cookies or persistent visitor IDs, no original query, fragment, investigation or emergency data in analytics, no offline queue and isolated failures.

## Stage 7A — Production trust and integrity

**Objective.** Establish who controls distribution and whether production matches an approved release.

**Dependencies.** Accepted handover, owner-authorised account access and confirmed stable commit.

**Deliverables.** Assess GitHub account, access, branch, tag and deployment protections. Prepare an independent SHA-256 release baseline, production comparison, monitoring and escalation plan, incident response and rollback procedures and private reporting arrangements.

**Acceptance.** Document control gaps, baseline custody and repeatable comparisons. Resolve or explicitly account for missing, changed and unexpected files. Demonstrate monitoring notification and rehearse recovery with a known-good copy.

**Owner gate.** Approve controls, baseline custody, monitoring, reporting channel and recovery process before trusting the baseline or advancing.

## Stage 7B — Trusted contact governance

**Objective.** Establish traceable authority for each published contact action.

**Dependencies.** Approved 7A evidence controls and authoritative AU and MY sources. Both directory datasets are marked draft. Formal publication approval is unresolved.

**Deliverables.** Review evidence and record country, source, verification date, reviewer, decision and review due date. Resolve both draft statuses, establish publication approval, automate review-date and expiry monitoring and validate emergency actions.

**Acceptance.** Reconcile every active website and telephone action with current evidence. Check expiry, malformed entries, source links and directory referrals without placing calls. Record unresolved conflicts and withhold approval for affected actions.

**Owner gate.** Approve each country's publication status, expired-source policy and any emergency contact change before production deployment.

## Stage 7C — Automated regression testing

**Objective.** Make critical behaviour repeatable before hardening.

**Dependencies.** Approved baseline and contact policy, synthetic fixtures and owner approval of any tooling or dependency.

**Deliverables.** Cover URL and message engines, consent and privacy including failed withdrawal, investigation data protection, Directory and Emergency, country and language switching, translation completeness, storage failures, service worker and cache consistency. Define Windows Chrome and iPhone Safari acceptance procedures.

**Acceptance.** Repeat runs against the same inputs agree. Checks detect intentional fixture mismatches, cover both countries and all languages, and distinguish automated evidence from device results. Record gaps and failures.

**Owner gate.** Approve tooling, coverage and outstanding risks before relying on the suite.

## Stage 7D — Browser and PWA hardening

**Objective.** Reduce browser and cached-resource risk without interrupting urgent tasks.

**Dependencies.** 7A integrity model and 7C regression coverage, including existing installations.

**Deliverables.** Assess service worker security, consistent Content Security Policy coverage, resource integrity enforcement and Subresource Integrity feasibility. Plan cache lifecycle improvements, failed installation recovery, update recovery and offline compatibility.

**Acceptance.** Check all pages under proposed policies. Demonstrate that failed preparation retains the working cache, updates avoid mixed resources, and existing installations recover offline and after reconnect. Record integrity feasibility limits.

**Owner gate.** Approve policy, integrity and lifecycle choices and compatibility evidence before rollout.

## Stage 7E — Investigation accuracy

**Objective.** Measure detection quality and help users identify the actual link under review.

**Dependencies.** Approved contact references, 7C tests, 7D browser constraints and an owner-approved evaluation protocol.

**Deliverables.** Assess an approved brand-reference dataset, create labelled synthetic regression datasets and conduct controlled phishing detection evaluation. Measure false positives and false negatives with denominators and record inconclusive results separately.

Plan guidance integrated with the existing URL checker in English, Traditional Chinese, Simplified Chinese and Bahasa Melayu. Cover Windows, macOS, iPhone and Android for email and SMS. Explain displayed text, embedded URL and final redirect destination separately. Explain how to copy a target without opening it, warn that previews may automatically fetch content and advise stopping if safe copying is unavailable.

**Acceptance.** Review measured errors against owner-agreed thresholds. Validate guidance across the platform, channel and language matrix using harmless examples. Confirm users can transfer a copied target to the checker and understand that it cannot establish final destination or safety.

**Owner gate.** Approve data provenance, evaluation criteria, wording and proposed integration. Automated embedded-link extraction and redirect expansion remain potential future enhancements outside approved scope.

## Stage 7F — Security acceptance and release

**Objective.** Establish release and recovery readiness.

**Dependencies.** Accepted evidence from 7A–7E and an owner-selected release scope.

**Deliverables.** Complete regression testing, verify production integrity, update documentation and release notes, prepare an owner-approved release package and record deployment verification and recovery readiness.

**Acceptance.** Reconcile test and integrity evidence, document residual risks and rehearse recovery. After separately authorised deployment, compare served files with approved bytes and verify fresh and existing installations.

**Owner gate.** Obtain explicit approval for release preparation, version, merge, tagging, publication and deployment before each applicable operation. Obtain final acceptance of deployed results or an owner-directed recovery decision.
