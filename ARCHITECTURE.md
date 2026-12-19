# Scam Shield architecture

This describes the v1.0.0 source at bcf7455, unchanged in 2254375. See [Project status](PROJECT-STATUS.md) for evidence limits and [Roadmap](ROADMAP.md) for proposed changes.

## Design and layout

GitHub Pages serves a multi-page PWA under /scam-shield/. Native HTML, CSS and JavaScript keep message analysis local and support offline use without accounts, a mandatory backend, a build step or remote executable dependencies. Each page loads its own scripts. Load order matters because the engines expose browser globals.

| Location | Responsibility |
|---|---|
| index.html, js/app.js, js/i18n.js | Home navigation and preference controls |
| investigate.html, check-url.html | Combined investigation and standalone URL checker |
| directory.html, emergency.html | Official contacts and situation-specific assistance |
| guide.html, quick-start-*.pdf | Multilingual guide and four downloadable guides |
| js/ | Engines, page controllers, translations, optional tools, analytics and updates |
| data/directory/, data/emergency/ | Separate au.json and my.json files in each directory |
| css/, assets/icons/, assets/images/, assets/ui/ | Shared and page styles, installation icons and local artwork |
| manifest.json, service-worker.js, connectivity.txt | Installation metadata, offline resources and connectivity probe |
| README.md, AGENTS.md | User and development guidance, owner controls |

## Investigation data flow

```mermaid
flowchart TD
    A[Combined investigation] --> B[Input classification]
    B -->|Message| C[Message engine]
    D[Local rules] --> C
    B -->|URL| E[URL engine]
    C -->|Extracted URLs| E
    F[Standalone checker] --> E
    E --> G[Local findings]
    C --> G
    A -->|Optional review| H[Hostname or editable AI prompt]
    H -->|User copies| I[Clipboard]
```

investigate.html:32–48 loads js/url-engine.js, js/message-rules.js, js/message-engine.js and js/investigation-engine.js before the UI in js/investigate.js. The coordinator identifies input, calls ScamShieldURL.analyze or ScamShieldMessageEngine.analyse and handles inconclusive results. js/check-url.js calls the URL engine directly.

The URL engine limits input, parses HTTP(S) with the browser URL API and can assume HTTPS for bare hosts. It checks credentials, internationalised names, IP addresses, HTTP, known shorteners, obfuscation and contextual words in hostname and path. Returned results omit original credentials, query and fragment. No local indicators is never proof of safety. Brand checks require verified references. js/check-url.js:48 supplies an empty list and the combined paths supply none.

js/message-engine.js:18–19 caps messages at 30,000 characters and checks up to 20 distinct URLs. It applies local rules and records truncation and unchecked counts. The engines cannot see missing hyperlink targets, follow redirects, inspect remote content or authenticate a sender.

## Country, language and reference data

Home reads and saves preferences in localStorage. Multiple page readers and translation tables make fallback consistency a maintenance concern. Storage access can fail. Guarded readers use defaults and analytics requires explicit permission.

| Key | Meaning |
|---|---|
| scamShieldCountry | Australia (AU) or Malaysia (MY). Home falls back to AU. |
| scamShieldLanguage | English (en), Traditional Chinese (zh-Hant), Simplified Chinese (zh-Hans) or Bahasa Melayu (ms). Default English. |
| scamShieldAnalyticsDisabled | Only the string "false" permits counting. "true", missing, malformed or unreadable values suppress it. |

js/i18n.js, feature-specific *-i18n.js files, inline Directory and guide tables and emergency scenario translations supply text. Native organisation names may remain unchanged.

- **Trusted Directory.** directory.html:437–500, 747–765 loads the selected country, checks schema and country, sorts and searches organisations and builds text-based cards. Verification, UTC dates, source format, HTTPS restrictions and dial/display consistency govern actions. Source links have a separate expiry policy. Both datasets say draft and the loader does not enforce dataset approval. The 25 AU and 26 MY organisation records carry verified labels.
- **Emergency Assistance.** emergency.html loads js/emergency-i18n.js, js/emergency-content.js and js/emergency.js. Obsolete country responses are ignored. Dataset, translation, scenario, source and contact checks precede rendering. Each country has seven scenarios with checklists, guidance and contact or directory actions. Direct contacts require approved, current content and verified source-backed records. Telephone display and dial values must agree (js/emergency.js:1255–1300).

## Installation, caching and updates

manifest.json uses relative scope and start URL, standalone display and standard and maskable icons. Use a supported browser's install menu or Safari Share → Add to Home Screen. Open online first. js/app.js:88 registers the worker. js/update.js:39–54 finds or registers it and checks for updates on foreground, online and page restoration events.

1. service-worker.js:2–89 opens scam-shield-v1.0.0-rc.2-r2 and uses reload requests with cache.addAll for 53 entries including the root, UI, data and HTML guide. The PDFs and connectivity probe are excluded.
2. The new worker waits for existing clients. The update notice offers instructions or deferral without forcing a reload. Finish urgent work, close all app tabs and installed windows, then reopen online.
3. Activation removes older scam-shield- caches after installation. Fetch handling only intercepts in-scope same-origin GETs on the explicit list. It matches by origin and path without query, returning cached content or fetching on a miss (lines 93–146).

The list and version are manual. Storage eviction, outdated data and inconsistent updates remain possible. No independent release digest is checked during installation.

## Network and trust boundaries

User evidence and JSON are untrusted. Text rendering, constrained actions and investigation-page CSP reduce exposure. Hosting supplies both code and reference data, so syntax and metadata cannot prove authenticity. Home, Directory and Emergency lack HTML CSP declarations. Production headers remain unverified.

- Hosting sees ordinary resource requests including country data paths. Emergency uses a timestamped same-origin connectivity.txt check with omitted credentials, no-store and rejected redirects (js/emergency.js:743–764). It contains no selected scenario.
- js/external-tools.js supports reviewed hostname copying. js/ai-investigation.js prepares editable prompts with optional best-effort masking. Google Safe Browsing, VirusTotal, ChatGPT, Gemini and official sites are user-directed. Opening a provider does not automatically submit evidence. Clipboard and provider processing are outside app control.
- js/analytics.js:4–54 runs only on the production Home paths at https://ytlim1.github.io/scam-shield/ and index.html. It skips offline, automated, GPC and DNT visits. After opt-in it attempts at most one GET per script instance to https://scam-shield.goatcounter.com/count with fixed p=/scam-shield/ and t=Scam Shield Home. It uses no-cors, omitted credentials, no-referrer, no-store and follows redirects. Routine network metadata may be visible.
- The checkbox supports withdrawal and synchronises on storage changes and page restoration. A failed write may leave a prior opt-in readable. Errors are isolated. No offline queue, retry, tracking cookies, persistent visitor IDs, original query or fragment, emergency data or investigation evidence are included in analytics.

Independent integrity monitoring, verified brand data and wider CSP coverage remain proposals. See [Security](SECURITY.md).
