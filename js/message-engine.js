/* ==========================================
   SCAM SHIELD
   Local Message Analysis Engine
   Version: 1.0.0-dev.1

   No network requests
   No external API
   No message storage
   ========================================== */

(function (global) {

  "use strict";

  const VERSION = "1.0.0-dev.1";
  const MAX_LENGTH = 30000;

  const severityWeight = {
    low: 1,
    medium: 2,
    high: 3
  };


  /* ==========================================
     TEXT NORMALISATION
     ========================================== */

  function normalise(text) {

    return text
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/\s+/g, " ")
      .trim();

  }


  /* ==========================================
     PROTECTIVE LANGUAGE CONTEXT
     ========================================== */

  function isProtectiveContext(
    text,
    position,
    pattern,
    phrases
  ) {

    const before = text.slice(
      Math.max(0, position - 60),
      position
    );

    const clause = before
      .split(/[.!?;。！？；\n]/)
      .pop()
      .split(/\b(?:but|however|tetapi)\b|但是|不過|不过/)
      .pop();

    const context = clause + pattern;

    return phrases.some(phrase => {

      const p = normalise(phrase);

      if (context.startsWith(p)) {

        const remainder = context.slice(p.length);

        return remainder.length <= 45;

      }

      const index = context.lastIndexOf(p);

      return index >= 0 &&
        index <= clause.length &&
        context.length - index - p.length <= 45;

    });

  }


  /* ==========================================
     FIND RULE MATCHES
     ========================================== */

  function findMatches(text, rule, protectivePhrases) {

    const languages = new Set();
    let matched = false;

    for (const [language, patterns] of
      Object.entries(rule.patterns)) {

      for (const rawPattern of patterns) {

        const pattern = normalise(rawPattern);

        let start = 0;

        while (start < text.length) {

          const position = text.indexOf(pattern, start);

          if (position === -1) break;

          const protectedMatch =
            isProtectiveContext(
              text,
              position,
              pattern,
              protectivePhrases
            );

          if (!protectedMatch) {

            matched = true;
            languages.add(language);

          }

          start = position + pattern.length;

        }

      }

    }

    if (!matched) return null;

    return {
      id: rule.id,
      category: rule.category,
      severity: rule.severity,
      languages: Array.from(languages)
    };

  }


  /* ==========================================
     EXTRACT VISIBLE URLS

     Extracts text only.
     Never opens or visits a URL.
     ========================================== */

  function extractURLs(message) {

    const pattern =
      /(?:https?:\/\/|www\.)[^\s<>"'，。！？；、]+/giu;

    const matches = message.match(pattern) || [];

    const cleaned = matches.map(url =>
      url.replace(/[.,;!?]+$/g, "")
    );

    const unique = Array.from(new Set(cleaned));

    return {
      urls: unique.slice(0, 20),
      truncated: unique.length > 20
    };

  }


  /* ==========================================
     CONTEXTUAL COMBINATIONS
     ========================================== */

  function applyCombinations(findings, urlCount) {

    const ids = new Set(
      findings.map(finding => finding.id)
    );

    const combinations = [];

    function add(id, category) {

      combinations.push({
        id,
        category,
        severity: "high"
      });

    }

    if (ids.has("M02") && ids.has("M01")) {

      add("C01", "threat_and_urgency");

    }

    if (ids.has("M02") && ids.has("M06")) {

      add("C02", "threat_and_payment");

    }

    if (ids.has("M09") && ids.has("M06")) {

      add("C03", "prize_and_payment");

    }

    if (ids.has("M13") && ids.has("M06")) {

      add("C04", "family_and_payment");

    }

    if (ids.has("M03") && ids.has("M05")) {

      add("C05", "authority_and_credentials");

    }

    if (ids.has("M06") && urlCount > 0) {

      add("C06", "payment_and_link");

    }

    if (ids.has("M11") && ids.has("M06")) {

      add("C07", "secrecy_and_payment");

    }

    return combinations;

  }


  /* ==========================================
     CLASSIFICATION
     ========================================== */

  function classify(findings) {

    if (findings.some(f => f.severity === "high")) {

      return "suspicious";

    }

    const mediumCount = findings.filter(
      f => f.severity === "medium"
    ).length;

    if (mediumCount >= 2) {

      return "suspicious";

    }

    if (findings.length > 0) {

      return "caution";

    }

    return "no_local_indicators";

  }


  /* ==========================================
     PROTECTIVE ADVICE

     Returns language-independent advice IDs.
     The future interface will translate them.
     ========================================== */

  function generateAdvice(findings, urlCount) {

    const ids = new Set(
      findings.map(finding => finding.id)
    );

    const advice = new Set();

    advice.add("pause_and_verify");

    if (urlCount > 0) {

      advice.add("do_not_open_unverified_links");

    }

    if (ids.has("M04") || ids.has("M05")) {

      advice.add("do_not_share_sensitive_information");

    }

    if (ids.has("M06") ||
        ids.has("M07") ||
        ids.has("M08") ||
        ids.has("M09")) {

      advice.add("do_not_make_unverified_payments");

    }

    if (ids.has("M10")) {

      advice.add("do_not_grant_remote_access");

    }

    if (ids.has("M13")) {

      advice.add("contact_family_using_known_number");

    }

    if (ids.has("M03") || ids.has("M02")) {

      advice.add("contact_organisation_independently");

    }

    if (ids.has("M11")) {

      advice.add("seek_help_from_trusted_person");

    }

    advice.add("no_safety_guarantee");

    return Array.from(advice);

  }


  /* ==========================================
     INCONCLUSIVE RESULT
     ========================================== */

  function inconclusive(reason) {

    return {
      engineVersion: VERSION,
      valid: false,
      classification: "inconclusive",
      reason,
      findingCount: 0,
      findings: [],
      urls: [],
      urlAnalysisPerformed: false,
      senderVerified: false,
      onlineReputation: "not_checked",
      advice: ["pause_and_verify"]
    };

  }


  /* ==========================================
     MAIN ANALYSIS FUNCTION
     ========================================== */

  function analyse(message) {

    if (typeof message !== "string") {

      return inconclusive("invalid_input");

    }

    if (message.length > MAX_LENGTH) {

      return inconclusive("message_too_long");

    }

    const text = normalise(message);

    if (!text) {

      return inconclusive("empty_message");

    }

    const dictionary =
      global.ScamShieldMessageRules;

    if (!dictionary ||
        !Array.isArray(dictionary.rules)) {

      return inconclusive("rules_unavailable");

    }

    const protectivePhrases = Object.values(
      dictionary.protectivePhrases || {}
    ).flat();

    const findings = [];

    for (const rule of dictionary.rules) {

      const finding = findMatches(
        text,
        rule,
        protectivePhrases
      );

      if (finding) {

        findings.push(finding);

      }

    }

    const extracted = extractURLs(message);

    const combinations = applyCombinations(
      findings,
      extracted.urls.length
    );

    findings.push(...combinations);

    findings.sort((a, b) =>
      severityWeight[b.severity] -
      severityWeight[a.severity]
    );

    return {

      engineVersion: VERSION,

      rulesVersion: dictionary.version,

      valid: true,

      classification: classify(findings),

      findingCount: findings.length,

      findings,

      urls: extracted.urls,

      urlCount: extracted.urls.length,

      urlExtractionTruncated: extracted.truncated,

      urlAnalysisPerformed: false,

      senderVerified: false,

      onlineReputation: "not_checked",

      advice: generateAdvice(
        findings,
        extracted.urls.length
      )

    };

  }


  /* ==========================================
     PUBLIC MODULE
     ========================================== */

  global.ScamShieldMessageEngine = {

    version: VERSION,

    maxLength: MAX_LENGTH,

    analyse

  };

})(globalThis);
