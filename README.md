# Scam Shield

**STOP · THINK · VERIFY**

A free, multilingual scam prevention and investigation web app for Australia and Malaysia. Scam Shield helps you recognise common scam warning signs, find official contacts and decide what to do when you suspect a scam.

**[Open Scam Shield](https://ytlim1.github.io/scam-shield/)**

**Release status:** `v1.0.0` — first stable release. See [GitHub Releases](https://github.com/ytlim1/scam-shield/releases) for published versions.

> [!IMPORTANT]
> No investigation result can prove that a message, caller or website is safe. Scam Shield supports your judgement; it does not replace independent verification, your bank, the police or professional assistance.

## If you think you have been scammed

- Stop communicating with the suspected scammer. Do not send more money or share additional information.
- If money or banking details are involved, contact your bank or payment provider immediately through its official app or an independently verified contact. Do not wait for a Scam Shield analysis.
- In Malaysia, for an online financial scam, also contact the **National Scam Response Centre (NSRC) on 997** promptly.
- For immediate physical danger, contact the local emergency services directly.
- Open [I've Been Scammed](https://ytlim1.github.io/scam-shield/emergency.html) for situation-specific guidance. Preserve relevant evidence when safe and report through official channels.

Official guidance: [Australia — Scamwatch](https://www.scamwatch.gov.au/stop-check-protect/what-to-do-if-youve-been-scammed) · [Malaysia — NSRC](https://www.malaysia.gov.my/en/topics/hotline-nsrc-997).

## What Scam Shield does

| Feature | What it provides |
| --- | --- |
| [Is This a Scam?](https://ytlim1.github.io/scam-shield/investigate.html) | Local analysis of suspicious messages, email text and website links, with warning signs and suggested next steps. |
| [Check URL](https://ytlim1.github.io/scam-shield/check-url.html) | A dedicated local URL structure check that does not visit the submitted address. |
| Online investigation | Optional links to Google Safe Browsing, VirusTotal and country-specific resources. Review the hostname before copying it; submit information yourself. |
| AI-assisted investigation | Optional preparation of a prompt for ChatGPT or Gemini from evidence you can edit and review before copying. Masking is available but cannot remove every secret. You decide whether to copy and submit the prompt. |
| [I've Been Scammed](https://ytlim1.github.io/scam-shield/emergency.html) | Country-specific guidance for seven situations, such as clicking a suspicious link, sharing credentials, losing money or allowing remote access to a device. |
| [Official Contacts](https://ytlim1.github.io/scam-shield/directory.html) | A searchable directory of banks, government agencies and other organisations, with verification details, official websites and available telephone actions. |

No account or subscription is required to use Scam Shield itself. External services may have separate access requirements.

### Countries and languages

Choose your country before looking up contacts or emergency guidance.

- **Australia (AU)** and **Malaysia (MY)**
- **English** · **繁體中文 (Traditional Chinese)** · **简体中文 (Simplified Chinese)** · **Bahasa Melayu**

The app remembers your country and language in the browser when storage is available. Organisation names and some official external resources may remain in their original language.

## Getting started

1. Open [Scam Shield](https://ytlim1.github.io/scam-shield/) in your browser.
2. Choose Australia or Malaysia and your preferred language.
3. Select **Is This a Scam?**, **I've Been Scammed** or **Official Contacts**.
4. To investigate a suspicious message or link, paste it as text without opening the link. Remove any sensitive information first, then select the check button.
5. Read the warning signs and limitations. If you remain uncertain, verify through a separate, trusted contact channel.

### Install on your device

Scam Shield is a Progressive Web App (PWA). You can use it directly in a browser or install it when your browser supports web apps.

- **iPhone/iPad:** Open the app in Safari, use the Share menu, choose *Add to Home Screen*, enable *Open as Web App* if offered, and add it.
- **Android:** Open the app in Chrome and choose the available *Install app* or *Add to Home screen* option.
- **Windows/macOS:** In a supported Chrome or Edge browser, use the install icon or the browser's app installation menu, if available.

Menu labels vary by browser and version. If an install option is unavailable, continue using the website in the browser.

Installation reference: [Apple Support](https://support.apple.com/en-au/guide/iphone/iph42ab2f3a7/ios) · [Chrome Help](https://support.google.com/chrome/answer/9658361).

### Offline use and updates

Open Scam Shield online first and allow the application files and contact data to be cached. Reopen it and test the essential features offline before relying on them.

After the offline cache is ready, local message and URL analysis, saved directory information, emergency instructions and the user guide can work without internet access. External websites, reputation checks, AI services and online reporting still need an internet connection. Calls also require a suitable telephone service.

Offline contact data may be outdated. Check verification information and independently confirm important contact details when possible. Browser storage can be cleared or evicted, and offline access is not guaranteed on every device.

When an in-app update is offered, finish any investigation or urgent task first. Close all Scam Shield tabs and installed-app windows, then reopen while online to allow the update to take effect.

## Privacy and limitations

Optional Home page usage statistics are disabled by default. Enable or disable them using the Home page checkbox. GoatCounter receives a fixed page identifier and routine connection information, including IP address and browser information; investigation content, query parameters and referrers are not sent by the analytics module. The preference is stored locally. Analytics respects DNT and GPC, skips offline visits and does not queue or retry them. See [GoatCounter privacy information](https://www.goatcounter.com/help/privacy).

**Local analysis is the default.** Scam Shield does not automatically send your investigation text or submitted URL to an external analysis service, and does not automatically open suspicious links.

- Investigation content is not intentionally saved in browser storage. Country and language preferences, and offline application files and reference data, may be stored locally.
- Do not enter passwords, PINs, one-time codes (OTP/TAC), bank account details, identity documents or private links. Clear investigation inputs after use. Browser and operating-system clipboard history may retain copied text.
- Online tools open external websites separately. Only manually submit information you have checked and are comfortable sharing. VirusTotal submissions may be shared with others.
- AI prompt masking is best-effort, not guaranteed anonymisation. Review and edit the evidence, then inspect the generated prompt before copying. AI services can process and retain submitted information under their own policies and may give incorrect answers.
- Normal website access may expose routine connection information to the hosting provider. Device keyboards, browser extensions, clipboard managers and external services are outside Scam Shield's control.

Local checks cannot establish sender identity, caller authenticity, actual website ownership or page content, redirects, hidden hyperlink targets, or live reputation. The app does not perform automatic phone-number ownership lookups, intercept calls or messages, scan files, block transactions, file reports on your behalf or recover money.

A result with few or no warning signs is **not a safety clearance**. External reputation and AI results are not safety guarantees either.

## Official Contacts and emergency guidance

The directory contains 51 organisations: 25 in Australia and 26 in Malaysia. Emergency guidance covers seven scenarios in each country across all four supported languages.

Contact records include verification sources and review dates. Verified and current records are eligible for their corresponding actions; missing, unverified or overdue details can disable direct website, call or copy actions. Verification refers to the documented sources, not a live guarantee of telephone availability or website safety.

Report discrepancies through the project's issue tracker without including personal information. During a real incident, use your bank or the relevant authority directly.

## Project documentation

- This README — project overview and quick-start instructions.
- [Multilingual user guide](https://ytlim1.github.io/scam-shield/guide.html) — eight topics in all four supported languages, accessible from the Home screen and available after the offline cache is ready.
- Quick Start PDFs — two A4 pages each, suitable for printing, saving or sharing:

  - [English](https://ytlim1.github.io/scam-shield/quick-start-en.pdf)
  - [繁體中文 (Traditional Chinese)](https://ytlim1.github.io/scam-shield/quick-start-zh-Hant.pdf)
  - [简体中文 (Simplified Chinese)](https://ytlim1.github.io/scam-shield/quick-start-zh-Hans.pdf)
  - [Bahasa Melayu](https://ytlim1.github.io/scam-shield/quick-start-ms.pdf)

PDF downloads require internet access. Save them to your device for offline reading.

## Development and maintenance

Scam Shield is a static HTML, CSS and JavaScript PWA hosted on GitHub Pages. Core investigation runs in the browser; no custom backend or AI API key is needed.

### Repository structure

| Path | Purpose |
| --- | --- |
| `index.html` | Home, country and language selection |
| `investigate.html`, `check-url.html` | Investigation interfaces |
| `emergency.html`, `directory.html` | Emergency guidance and contact directory |
| `js/`, `css/`, `assets/` | Analysis engines, localisation, interface logic and visual assets |
| `data/directory/au.json`, `data/directory/my.json` | Country-specific directory records |
| `data/emergency/au.json`, `data/emergency/my.json` | Emergency scenarios, contacts, sources and translations |
| `guide.html`, `quick-start-*.pdf` | Multilingual user guide and printable quick starts |
| `manifest.json`, `service-worker.js` | Web app metadata and offline cache |

### Run a local development copy

With Git and Python 3 installed:

```sh
git clone https://github.com/ytlim1/scam-shield.git
cd scam-shield
python -m http.server 8000
```

Open `http://localhost:8000/` in a supported browser. On systems that use `python3` instead of `python`, substitute that command. Use a local web server rather than opening the HTML files directly from disk, so that fetching JSON data and service worker behaviour can be tested.

### Changes and release checks

- Use a separate branch and review changes through a pull request before merging into `main`.
- When updating contacts or emergency guidance, use official sources, record verification and review dates, and check all relevant translations and contact actions.
- Test both countries, all supported language settings, local investigations, emergency scenarios, directory links, privacy controls, and offline operation.
- Test updates from a previously installed version as well as a fresh browser session. Keep the cache file list and cache version consistent with deployed application changes.
- Use harmless invented examples during tests. Never submit real credentials or test actual emergency calls.

Report bugs, inaccurate contacts or suggestions via [GitHub Issues](https://github.com/ytlim1/scam-shield/issues). Issues are public: do not post personal information, confidential evidence or private links.

---

Scam Shield is an independent project, not an official government, banking, law-enforcement or emergency service.

**STOP · THINK · VERIFY** — pause before you act, and verify independently.
