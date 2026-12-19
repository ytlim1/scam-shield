# Scam Shield — Agent Instructions

## 1. Project Identity

- Project: Scam Shield
- Project owner: Why Tee Lim
- Stable baseline: v1.0.0
- Repository: ytlim1/scam-shield
- Production hosting: GitHub Pages
- Application type: Progressive Web App (PWA)
- Production URL: https://ytlim1.github.io/scam-shield/

Scam Shield is a free, privacy-first application designed
to help users recognise, investigate and respond to scams.

The project owner retains final authority over requirements,
architecture, changes, merges, deployments and releases.

## 2. Core Functionality

Preserve the following existing capabilities:

- URL Investigation
- Trusted Directory
- Emergency Assistance
- Country selection
- Language selection
- PWA installation
- Offline functionality
- User documentation
- Optional usage statistics

Do not remove or materially alter existing functionality
without explicit approval.

## 3. Supported Countries

- Australia (AU)
- Malaysia (MY)

Preserve country-specific data, emergency instructions,
official resources and user preferences.

Do not introduce additional countries without approval.

## 4. Supported Languages

- English (en)
- Traditional Chinese (zh-Hant)
- Simplified Chinese (zh-Hans)
- Bahasa Melayu (ms)

All new user-facing functionality must support all four
languages unless explicitly approved otherwise.

Preserve native-language organisation names where appropriate.

Check translations for completeness, consistency and accuracy.

## 5. Architecture

Preserve the existing client-side PWA architecture.

Do not introduce:

- Mandatory backend services
- Mandatory user accounts
- Paid external dependencies
- Unnecessary frameworks
- Remote executable scripts
- Unapproved third-party services

Architectural changes require explicit approval.

Inspect the existing implementation before making assumptions
about file locations, interfaces or dependencies.

## 6. Privacy Requirements

Privacy is a core project requirement.

- Analytics must remain disabled by default.
- Analytics participation must remain voluntary.
- Users must be able to withdraw consent.
- Respect Global Privacy Control and Do Not Track.
- Do not introduce tracking cookies.
- Do not introduce persistent visitor identifiers.
- Do not transmit URL investigation content.
- Do not transmit emergency assistance information.
- Do not transmit original URL query parameters or fragments
  to the analytics provider.
- Do not queue analytics events while offline.
- Analytics failures must not interrupt core functionality.

The approved analytics provider is GoatCounter.

Any expansion of analytics collection requires approval.

## 7. Security Requirements

Treat Scam Shield as a security-sensitive application.

- Never automatically navigate to suspicious URLs.
- Never execute content obtained from suspicious websites.
- Never transmit user investigation data without approval.
- Treat external data and user input as untrusted.
- Prevent cross-site scripting and unsafe HTML injection.
- Do not expose credentials, secrets or access tokens.
- Avoid unnecessary external dependencies.
- Preserve HTTPS deployment.
- Report discovered vulnerabilities clearly.
- Do not silently weaken existing security controls.

Do not claim that a URL is guaranteed to be safe.

Risk assessments must communicate uncertainty appropriately.

## 8. Trusted Directory and Emergency Data

Treat Trusted Directory and Emergency Assistance data
as security-critical resources.

- Verify official URLs and telephone numbers using
  authoritative sources.
- Never invent contact details.
- Never silently replace official contact information.
- Preserve country-specific distinctions.
- Document the source and verification date of changes.
- Flag conflicting or unverified information for review.

Changes to emergency contact information require explicit
owner approval before production deployment.

## 9. Offline and PWA Requirements

Preserve existing offline capabilities.

When modifying application resources:

- Review service worker dependencies.
- Review cache versioning requirements.
- Prevent stale or incompatible cached resources.
- Test first-time installation.
- Test application updates.
- Test offline operation.
- Test recovery after reconnecting.
- Test existing installed PWA behaviour.

Do not remove a working cache before a replacement
has been successfully prepared.

## 10. User Preferences

Preserve existing preference behaviour.

Known storage keys include:

- scamShieldCountry
- scamShieldLanguage
- scamShieldAnalyticsDisabled

Inspect the current implementation for additional keys.

Do not rename or change the meaning of existing keys
without an approved migration strategy.

Handle malformed values and unavailable storage gracefully.

## 11. GitHub Development Workflow

Never commit directly to the production main branch.

For implementation tasks:

1. Inspect the repository.
2. Understand the requirements.
3. Identify affected components.
4. Explain the proposed approach.
5. Work on a separate development branch.
6. Make focused changes.
7. Run relevant tests.
8. Review the complete diff.
9. Prepare a pull request for owner review.

Do not merge pull requests without explicit approval.

Do not force-push, delete branches or modify release tags
without explicit approval.

Do not deploy or publish releases independently.

## 12. Testing Requirements

Every implementation task must include appropriate testing.

Consider:

- Functional tests
- Regression tests
- Multilingual tests
- Country-switching tests
- Preference persistence tests
- Offline tests
- Service worker update tests
- Security tests
- Privacy tests
- File integrity tests
- Browser compatibility tests

Windows Chrome and iPhone Safari are important
real-world acceptance environments.

Clearly distinguish:

- PASS: Test executed successfully.
- FAIL: Test executed unsuccessfully.
- NOT RUN: Test not executed.
- BLOCKED: Test could not be executed.

Never fabricate test results.

Never describe unexecuted tests as passed.

## 13. Change Management

Prefer small, focused and reversible changes.

- Avoid unrelated refactoring.
- Avoid unnecessary file replacements.
- Preserve established coding conventions.
- Maintain backward compatibility where practical.
- Explain changes to dependencies and configuration.
- Update affected documentation.
- Identify potential regressions.

If requirements are ambiguous, request clarification
before making consequential changes.

## 14. Release Management

The v1.0.0 stable release must be preserved.

Use semantic versioning for future releases.

Do not independently:

- Change the production version
- Create release tags
- Publish release candidates
- Publish stable releases
- Modify historical releases
- Deploy unapproved changes

Release approval belongs to the project owner.

## 15. Documentation

Maintain accurate documentation alongside code changes.

Document:

- Architecture decisions
- User-facing changes
- Security considerations
- Privacy implications
- Testing procedures
- Known limitations
- Release notes

Inspect existing documentation before creating duplicates.

Do not allow documentation to contradict actual behaviour.

## 16. Reporting Requirements

For each completed task, report:

1. Summary of work performed
2. Files changed
3. Reason for each significant change
4. Tests executed and actual results
5. Tests not executed
6. Security and privacy implications
7. Potential regressions
8. Known limitations
9. Decisions requiring owner approval
10. Recommended next steps

Report uncertainty honestly.

Do not conceal failures or unresolved problems.

## 17. Development Priorities

Current priorities include:

- Security audit of v1.0.0
- Repository and account protection review
- Production file integrity monitoring
- SHA-256 integrity verification
- Service worker security assessment
- Security vulnerability reporting
- Real-world phishing detection accuracy testing
- Official distribution and authenticity guidance
- Multilingual guidance for revealing hidden URLs
- Social media sharing improvements

These priorities do not constitute permission to
implement changes without an approved task.

## 18. Initial Codex Assignment

The initial assignment is a read-only repository audit.

Do not modify application files during this audit.

Inspect the actual repository and report:

- Application architecture
- Existing security controls
- Existing integrity verification mechanisms
- Privacy safeguards
- Service worker behaviour
- Automated test coverage
- Documentation completeness
- Technical debt
- Potential vulnerabilities
- Recommended remediation priorities

Distinguish verified findings from assumptions.

## 19. Guiding Principle

STOP - THINK - VERIFY

Security, privacy, reliability and user trust take
precedence over development speed or feature expansion.
