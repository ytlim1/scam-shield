// ============================================================
// SCAM SHIELD
// STOP · THINK · VERIFY
//
// File: js/url-engine.js
// Version: 1.0.0-dev.2
//
// Local URL analysis engine.
// No network requests, storage, external APIs or navigation.
// ============================================================

(function (root) {
    "use strict";

    const VERSION = "1.0.0-dev.2";
    const MAX_INPUT_LENGTH = 8192;

    // --------------------------------------------------------
    // Known URL-shortening services
    // --------------------------------------------------------

    const SHORTENERS = Object.freeze([
        "bit.ly",
        "tinyurl.com",
        "t.co",
        "is.gd",
        "ow.ly",
        "buff.ly",
        "cutt.ly",
        "rb.gy",
        "shorturl.at",
        "rebrand.ly",
        "tiny.cc",
        "lnkd.in",
        "goo.gl"
    ]);

    // --------------------------------------------------------
    // Suspicious contextual keywords
    //
    // Keywords alone do not establish malicious intent.
    // --------------------------------------------------------

    const KEYWORDS = Object.freeze([
        "verify",
        "verification",
        "suspend",
        "suspended",
        "unlock",
        "reactivate",
        "password",
        "credential",
        "urgent",
        "account-update",
        "security-alert",
        "claim-reward",
        "claim-prize",
        "refund",
        "wallet-connect"
    ]);

    // --------------------------------------------------------
    // Finding structure
    // --------------------------------------------------------

    function createFinding(id, severity, details = {}) {
        return {
            id,
            severity,
            details
        };
    }

    function invalidResult(id) {
        return {
            engineVersion: VERSION,
            valid: false,
            classification: "invalid_input",
            hostname: null,
            protocol: null,
            onlineReputation: "not_checked",
            findings: [
                createFinding(id, "error")
            ]
        };
    }

    // --------------------------------------------------------
    // Hostname utilities
    // --------------------------------------------------------

    function normalizeHostname(hostname) {
        return hostname
            .toLowerCase()
            .replace(/\.$/, "");
    }

    function matchesDomain(hostname, domain) {
        return (
            hostname === domain ||
            hostname.endsWith("." + domain)
        );
    }

    function isIPAddress(hostname) {
        const ipv4 =
            /^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname);

        const ipv6 =
            hostname.startsWith("[") &&
            hostname.endsWith("]");

        return ipv4 || ipv6;
    }

    // --------------------------------------------------------
    // Edit distance for lookalike brand detection
    // --------------------------------------------------------

    function editDistance(a, b) {
        const previous = Array.from(
            { length: b.length + 1 },
            (_, i) => i
        );

        for (let i = 1; i <= a.length; i++) {
            let diagonal = previous[0];
            previous[0] = i;

            for (let j = 1; j <= b.length; j++) {
                const old = previous[j];

                previous[j] = Math.min(
                    previous[j] + 1,
                    previous[j - 1] + 1,
                    diagonal + (
                        a[i - 1] === b[j - 1] ? 0 : 1
                    )
                );

                diagonal = old;
            }
        }

        return previous[b.length];
    }

    function normalizeLookalike(value) {
        return value
            .toLowerCase()
            .replace(/0/g, "o")
            .replace(/1/g, "l")
            .replace(/3/g, "e")
            .replace(/4/g, "a")
            .replace(/5/g, "s")
            .replace(/7/g, "t")
            .replace(/-/g, "");
    }

    // --------------------------------------------------------
    // Brand reference validation
    //
    // Brand data must be supplied separately.
    // Only explicitly verified entries are accepted.
    // --------------------------------------------------------

    function prepareBrands(brands) {
        if (!Array.isArray(brands)) {
            return [];
        }

        return brands
            .filter(brand =>
                brand &&
                brand.verified === true &&
                typeof brand.name === "string" &&
                Array.isArray(brand.aliases) &&
                Array.isArray(brand.domains)
            )
            .map(brand => ({
                name: brand.name,

                aliases: brand.aliases
                    .filter(alias =>
                        typeof alias === "string" &&
                        /^[a-z0-9-]{4,40}$/i.test(alias)
                    )
                    .map(alias => alias.toLowerCase()),

                domains: brand.domains
                    .filter(domain =>
                        typeof domain === "string" &&
                        /^(?:[a-z0-9-]+\.)+[a-z0-9-]+\.?$/i
                            .test(domain)
                    )
                    .map(normalizeHostname)
            }))
            .filter(brand =>
                brand.aliases.length > 0 &&
                brand.domains.length > 0
            );
    }

    // --------------------------------------------------------
    // Brand impersonation checks
    // --------------------------------------------------------

    function checkBrands(hostname, brands, findings) {
        const labels = hostname.split(".");

        for (const brand of brands) {

            // An approved domain is not proof of safety.
            // It only suppresses this brand's mismatch check.

            const officialMatch = brand.domains.some(
                domain => matchesDomain(hostname, domain)
            );

            if (officialMatch) {
                continue;
            }

            // U05: Official domain embedded inside
            // an unrelated hostname.

            const misleadingDomain = brand.domains.find(
                domain =>
                    hostname.startsWith(domain + ".") ||
                    hostname.includes("." + domain + ".")
            );

            if (misleadingDomain) {
                findings.push(createFinding(
                    "U05",
                    "high",
                    {
                        brand: brand.name,
                        referenceDomain: misleadingDomain
                    }
                ));

                continue;
            }

            // U04: Brand name appears in an unrelated
            // hostname.

            const directMatch = brand.aliases.some(
                alias => labels.some(
                    label => label.includes(alias)
                )
            );

            if (directMatch) {
                findings.push(createFinding(
                    "U04",
                    "medium",
                    { brand: brand.name }
                ));

                continue;
            }

            // U06: Possible lookalike spelling.

            const lookalike = brand.aliases.some(alias => {
                if (alias.length < 5) {
                    return false;
                }

                const normalizedAlias =
                    normalizeLookalike(alias);

                return labels.some(label => {
                    const normalizedLabel =
                        normalizeLookalike(label);

                    if (normalizedLabel.length < 5) {
                        return false;
                    }

                    if (
                        Math.abs(
                            normalizedLabel.length -
                            normalizedAlias.length
                        ) > 1
                    ) {
                        return false;
                    }

                    return (
                        normalizedLabel === normalizedAlias ||
                        editDistance(
                            normalizedLabel,
                            normalizedAlias
                        ) === 1
                    );
                });
            });

            if (lookalike) {
                findings.push(createFinding(
                    "U06",
                    "medium",
                    { brand: brand.name }
                ));
            }
        }
    }

    // --------------------------------------------------------
    // Main analysis function
    // --------------------------------------------------------

    function analyze(input, options = {}) {
        if (typeof input !== "string") {
            return invalidResult("U01");
        }

        if (input.length > MAX_INPUT_LENGTH) {
            return invalidResult("U01_LENGTH");
        }

        const raw = input.trim();

        if (!raw) {
            return invalidResult("U01");
        }

        // Reject invisible control characters rather
        // than allowing the browser to silently remove them.

        if (/[\u0000-\u001f\u007f]/.test(raw)) {
            return invalidResult("U01_CONTROL");
        }

        if (/^https?:/i.test(raw) && !/^https?:\/\/[^/\s]/i.test(raw)) {
            return invalidResult("U01");
        }

        const findings = [];

        let candidate = raw;
        let assumedHTTPS = false;

        // Allow a hostname without an explicit scheme.
        // Distinguish common hostname:port input.

        const hasScheme =
            /^[a-z][a-z0-9+.-]*:/i.test(candidate);

        const hostnameWithPort =
            /^(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]+:\d+(?:[/?#]|$)/iu
                .test(candidate);

        if (!hasScheme || hostnameWithPort) {
            candidate = candidate.startsWith("//")
                ? "https:" + candidate
                : "https://" + candidate;

            assumedHTTPS = true;
        }

        let parsed;

        try {
            parsed = new URL(candidate);
        } catch (error) {
            return invalidResult("U01");
        }

        // U02: Unsupported protocols

        if (
            parsed.protocol !== "http:" &&
            parsed.protocol !== "https:"
        ) {
            return {
                ...invalidResult("U02"),
                protocol: parsed.protocol
            };
        }

        const hostname =
            normalizeHostname(parsed.hostname);

        if (!hostname || (!isIPAddress(hostname) &&
            (!hostname.includes(".") || hostname.length > 253 ||
             !hostname.split(".").every(label =>
                 /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))))) {
            return invalidResult("U01");
        }

        // U03: Embedded credentials

        if (parsed.username || parsed.password) {
            findings.push(createFinding(
                "U03",
                "high"
            ));
        }

        // U04, U05, U06: Brand-related checks

        const brands = prepareBrands(options?.brands);

        checkBrands(hostname, brands, findings);

        // U07: Internationalised domain

        if (
            hostname.split(".").some(
                label => label.startsWith("xn--")
            )
        ) {
            findings.push(createFinding(
                "U07",
                "low"
            ));
        }

        // U08: IP address

        if (isIPAddress(hostname)) {
            findings.push(createFinding(
                "U08",
                "low"
            ));
        }

        // U09: Unencrypted HTTP

        if (parsed.protocol === "http:") {
            findings.push(createFinding(
                "U09",
                "low"
            ));
        }

        // U10: URL-shortening service

        if (
            SHORTENERS.some(
                domain => matchesDomain(hostname, domain)
            )
        ) {
            findings.push(createFinding(
                "U10",
                "low"
            ));
        }

        // U11: Possible obfuscation

        const encodedCount =
            (raw.match(/%[0-9a-f]{2}/gi) || []).length;

        const hasNestedEncoding =
            /%25[0-9a-f]{2}/i.test(raw);

        const hasBackslash = raw.includes("\\");

        const hasInvisibleUnicode =
            /[\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/
                .test(raw);

        const unusualEncoding =
            encodedCount >= 10;

        if (
            hasNestedEncoding ||
            hasBackslash ||
            hasInvisibleUnicode ||
            unusualEncoding
        ) {
            findings.push(createFinding(
                "U11",
                (
                    hasInvisibleUnicode ||
                    hasBackslash
                ) ? "medium" : "low",
                {
                    encodedCount,
                    hasNestedEncoding,
                    hasBackslash,
                    hasInvisibleUnicode
                }
            ));
        }

        // U12: Contextual keywords
        //
        // Inspect hostname and pathname only.
        // Do not return query strings or fragments.

        let decodedPath = parsed.pathname;

        try {
            decodedPath =
                decodeURIComponent(parsed.pathname);
        } catch (error) {
            // Retain the original encoded pathname.
        }

        const context = (
            hostname + " " + decodedPath
        ).toLowerCase();

        const tokens = context.split(/[^a-z0-9]+/);

        const matchedKeywords = KEYWORDS.filter(
            keyword => keyword.includes("-")
                ? context.includes(keyword)
                : tokens.includes(keyword)
        );

        if (matchedKeywords.length > 0) {
            findings.push(createFinding(
                "U12",
                "low",
                { keywords: matchedKeywords }
            ));
        }

        // ----------------------------------------------------
        // Result classification
        //
        // No numerical safety score.
        // No "safe website" classification.
        // ----------------------------------------------------

        let classification =
            "no_local_indicators";

        if (
            findings.some(finding =>
                finding.severity === "high" ||
                finding.severity === "medium"
            )
        ) {
            classification =
                "suspicious_indicators";
        } else if (findings.length > 0) {
            classification =
                "caution";
        }

        const severityOrder = {
            high: 0,
            medium: 1,
            low: 2
        };

        findings.sort(
            (a, b) =>
                severityOrder[a.severity] -
                severityOrder[b.severity]
        );

        // Deliberately exclude the original URL,
        // username, password, query string and fragment
        // from the returned result.

        return {
            engineVersion: VERSION,
            valid: true,
            classification,
            hostname,
            protocol: parsed.protocol,
            port: parsed.port || null,
            assumedHTTPS,
            onlineReputation: "not_checked",
            brandCheckPerformed: brands.length > 0,
            findingCount: findings.length,
            findings
        };
    }

    // --------------------------------------------------------
    // Public engine interface
    // --------------------------------------------------------

    root.ScamShieldURL = Object.freeze({
        version: VERSION,
        analyze
    });

})(globalThis);
