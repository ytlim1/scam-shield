# Scam Shield testing and acceptance

## Evidence and scope

Use PASS for an executed check meeting expectations, FAIL for an executed check that did not, NOT RUN for an unexecuted test and BLOCKED when a specific obstacle prevented execution. Record the obstacle. Keep static inspection, automation, browser observation and production evidence separate. Never infer a runtime pass from source.

README.md describes manual acceptance procedures. Open online first, confirm country and language, check local investigation, directory and emergency actions, privacy controls and offline access. Test fresh and existing installations. Finish active tasks, close all tabs and app windows and reopen online for updates. Historical manual acceptance results are separate from the 19 December 2026 static audit. No historical device outcomes are asserted here.

No tracked automated suite was identified. This handover introduces no runner, dependency or executable test. Proposed procedures below require future authorisation.

## Initial audit evidence

### PASS — Completed read-only checks

| ID | Check | Result |
|---|---|---|
| AUD-01 | Locate and read AGENTS.md | PASS |
| AUD-02 | Verify working directory | PASS |
| AUD-03 | Verify current branch | PASS |
| AUD-04 | Verify expected main commit | PASS |
| AUD-05 | Verify release tag and commit | PASS |
| AUD-06 | Compare release application files to current main | PASS |
| AUD-07 | Verify remote configuration | PASS |
| AUD-08 | Enumerate tracked files | PASS |
| AUD-09 | Parse all four country JSON files | PASS |
| AUD-10 | Verify directory organisation counts | PASS |
| AUD-11 | Verify emergency scenario counts | PASS |
| AUD-12 | Verify emergency translation-key presence | PASS |
| AUD-13 | Inspect directory verification metadata | PASS, discrepancy recorded |
| AUD-14 | Verify declared precache resource existence | PASS |
| AUD-15 | Independently calculate guide inline CSS SHA-256 | PASS |
| AUD-16 | Independently calculate guide inline JavaScript SHA-256 | PASS |
| AUD-17 | Verify final Git working tree | PASS |

AUD-13 records completion of inspection. SEC-05 records the draft status discrepancy.

### FAIL — Unmet static assurance checks

| Check | Result |
|---|---|
| Application-wide SHA-256 baseline present | FAIL |
| Tracked automated regression suite present | FAIL |
| CSP declarations present on all application pages | FAIL |
| Directory dataset-level approval enforcement present | FAIL |
| Verified production brand reference collection active | FAIL |
| Stable release and cache naming consistent | FAIL |

These are source-level acceptance checks. No browser tests were executed.

### NOT RUN

| Test category | Status |
|---|---|
| Windows Chrome functional testing | NOT RUN |
| iPhone Safari functional testing | NOT RUN |
| PWA first installation | NOT RUN |
| Existing installed PWA update | NOT RUN |
| Offline application navigation | NOT RUN |
| Reconnection recovery | NOT RUN |
| Service worker installation failure recovery | NOT RUN |
| Country switching through the UI | NOT RUN |
| Language switching through the UI | NOT RUN |
| Malformed storage runtime testing | NOT RUN |
| Runtime analytics consent testing | NOT RUN |
| Runtime GPC and DNT testing | NOT RUN |
| Browser network capture | NOT RUN |
| Clipboard behaviour | NOT RUN |
| Browser-based HTML injection regression testing | NOT RUN |
| URL detection accuracy testing | NOT RUN |
| Official telephone number re-verification | NOT RUN |
| Official contact website re-verification | NOT RUN |
| PDF content and visual inspection | NOT RUN |
| Production file integrity comparison | NOT RUN |
| GitHub account security review | NOT RUN |

The initial audit reference for SEC-05 is the [accepted findings register](PROJECT-STATUS.md). The two guide hashes cover inline script and style only. The 53-entry worker inventory check established local resource existence, not offline availability.

## Proposed regression suites and expected outcomes

Use harmless invented inputs, reserved example domains and isolated test doubles. Never visit suspicious sites, enter real evidence, place emergency calls or send analytics test traffic to the live provider. Use approved fixtures outside production. Do not weaken deployed controls to facilitate a test.

| Area | Exercise | Expected evidence |
|---|---|---|
| URL engine | Empty, malformed, host-only, unsupported scheme, internationalised and encoded inputs, length boundaries | Consistent parsing, warnings or inconclusive output, no safety guarantee, credentials, query and fragment omitted from results |
| Messages | Synthetic rule examples, duplicate URLs, 20 and 21 distinct URLs, 30,000 and 30,001 characters | Limits respected, unchecked URLs reported and unavailable analysis distinguished from a clean result |
| Investigation privacy | Observe network, history, storage and clipboard before and after analysis, reset and page restoration | No automatic destination visit, evidence upload or intentional persistent evidence storage. Copy and external actions require user intent. |
| Rendering and security | Display inert markup-like text in local fixtures, inspect link targets, CSP and isolation | Literal text, validated actions, no unexpected execution or navigation. Record missing policies separately. |
| Preferences | Switch AU and MY, change language, reload, reopen, simulate unavailable, malformed and read-only storage | Country and language persist when available. Safe fallback and no interrupted core task on failure. |
| Translations | Compare keys, placeholders, navigation, warnings, fallback and guide text | No missing or mismatched content. Human review confirms meaning and appropriate native organisation names. |
| Directory | Check schema, country, IDs, source, approval, dates, HTTPS, displayed and dialled number agreement | Report draft status independently of verified records. Inspect expired actions and separate source-link behaviour against owner policy. |
| Emergency | Validate all seven scenarios per country, translations, source and contact references, dates, directory referrals and country changes | Correct country and current approved actions only. Invalid or stale records cannot expose unapproved direct actions. |
| Cache inventory | Compare paths, case, resource references, manifest, icons, manual version and worker scope | Every intended resource available, exclusions documented, unrelated requests bypass worker and prior cache survives failed preparation |

For Australia (AU) and Malaysia (MY), test English (en), Traditional Chinese (zh-Hant), Simplified Chinese (zh-Hans) and Bahasa Melayu (ms) on each target. Record all eight country/language combinations per environment. Confirm country-specific guidance after switching and on reload. Verify official websites and telephone details against authoritative sources independently, record date and reviewer and escalate conflicting records. Never silently replace data.

## Proposed analytics privacy checks

Use an isolated request recorder with controlled origin, path and privacy signals. Production-only and webdriver guards can suppress traffic. A negative test without a working positive control is inconclusive.

1. Check missing, malformed and disabled scamShieldAnalyticsDisabled values, other origins and non-Home pages. Expect no count. Confirm no tracking cookies or persistent visitor identifiers.
2. With explicit opt-in (stored string "false"), verify at most one Home attempt per script instance. Inspect fixed p=/scam-shield/ and t=Scam Shield Home, omitted credentials, no referrer and no original query, fragment, investigation or emergency content.
3. Withdraw consent, verify stored "true", synchronisation across tabs and suppression after reload. Separately simulate a failed write with an existing readable opt-in. Record the warning, checkbox state and next-load behaviour. Report any resumed counting as a withdrawal risk (SEC-10).
4. Independently check GPC, DNT, offline use and reconnect. Expect suppression and no queue or replay. Simulate provider failure and confirm navigation, investigation and assistance remain usable.

## Proposed investigation accuracy evaluation

Stage 7E requires separate owner authorisation. No evaluation results are claimed.

1. **Verify labels.** Use labelled legitimate and phishing datasets. Record source, collection date, permitted use, verification evidence and reviewer for each sample. Exclude disputed labels pending review and report exclusions.
2. **Protect the evaluation set.** Remove duplicates and keep related samples together when separating development and evaluation data. Freeze a versioned holdout before tuning. Keep it out of rule design, brand references and threshold selection. Replace any contaminated holdout before drawing conclusions.
3. **Agree on criteria before testing.** Obtain owner approval for the mapping from engine outputs to positive, negative or inconclusive, minimum sample sizes, metric thresholds and maximum inconclusive rates. Positive means predicted phishing. A negative prediction does not establish safety.
4. **Run offline.** Analyse inert text in an isolated environment with networking disabled. Never visit suspicious URLs, resolve redirects or submit samples to external services.
5. **Compare versions.** Run the baseline and candidate on the same frozen samples under identical conditions. Report version identifiers, total and per-class sample sizes, counts, denominators, before-and-after metrics, changes and threshold outcomes.

| Verified label | Predicted phishing | Predicted legitimate |
|---|---|---|
| Phishing | True positive (TP) | False negative (FN) |
| Legitimate | False positive (FP) | True negative (TN) |

For conclusive predictions, report false-positive rate FP / (FP + TN), false-negative rate FN / (FN + TP), precision TP / (TP + FP) and recall TP / (TP + FN). Mark zero-denominator metrics undefined.

Report inconclusive counts and rates separately by verified class and overall, using all evaluated samples in each group as the denominator. Show these alongside the metrics so increased abstention cannot obscure missed cases.

## Proposed release integrity checks

Confirm owner-approved commit, tag and independent reference custody. Inventory release paths separately from repository-only files. Calculate SHA-256 over approved release bytes and compare each served file using the same byte representation. Record path, timestamp, expected and observed digest, response status and unexplained additions, omissions or transformations. Investigate discrepancies before acceptance. A matching local tag alone cannot verify deployed bytes.

## Proposed device and PWA acceptance

- **Windows Chrome.** Record Windows and Chrome versions, test a clean browser session, install through the available browser menu, launch standalone and repeat with an existing installation. Check keyboard navigation, focus, zoom and update instructions across open tabs.
- **iPhone Safari.** Record device and iOS version. Test Safari and Share → Add to Home Screen, enabling Open as Web App if offered. Launch from the icon, test touch, text scaling, background and restoration, then repeat with a prior installed version. Record browser and standalone storage separately.

For each environment, prepare the cache online, close and reopen offline, then check local URL and message results, saved Directory, Emergency and HTML guide. External tools require connectivity and PDFs are outside the precache. Check stale data warnings and reconnect recovery. Test interrupted first installation separately from an interrupted update. In an isolated update fixture confirm the previous working cache remains usable on failure. Retry online, defer the waiting update during an active task, close all clients and reopen. Verify coherent new resources, preferences, no forced reload, old-cache cleanup after successful preparation and renewed offline use.

## Release acceptance and failure handling

Record case ID, commit, release, cache version, environment, device, country, language, network and storage state, fixture, steps, expected and actual results, classification, reviewer and timestamp. Attach sanitised observations or hashes, never secrets or private evidence.

On failure preserve redacted evidence, identify affected scope, compare with the approved baseline and notify the owner privately for sensitive issues under [Security](SECURITY.md). Pause affected acceptance. After an authorised fix rerun the case and related regressions. Keep original failures visible alongside retest results.

Require complete regression evidence, verified integrity and contacts, privacy and multilingual checks, both target environments, update and recovery readiness, current documentation and explicit owner review of residual risks. Escalate unresolved failures and missing evidence. Never count BLOCKED or NOT RUN as PASS. Release and deployment require separate owner approval under [Roadmap](ROADMAP.md).
