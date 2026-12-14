/* ==========================================
   SCAM SHIELD
   Local Message Analysis Engine
   Version: 1.0.0-dev.9

   Integrated local URL analysis

   No network requests
   No external API
   No message storage
   ========================================== */

(function (global) {

  "use strict";

  const VERSION = "1.0.0-dev.9";
  const MAX_LENGTH = 30000;
  const MAX_URLS = 20;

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
      .replace(/[^\S\r\n]+/g, " ")
      .trim();

  }


  /* ==========================================
     PROTECTIVE LANGUAGE CONTEXT
     ========================================== */

  // Suppress only narrowly recognised prohibitions. Ambiguous continuations
  // retain the original finding; no general-purpose negation inference.
  function isProtectiveContext(text, position, pattern, rule, language) {
    const before = text.slice(0, position);
    const after = text.slice(position + pattern.length);
    const prefix = before.split(/[.!?;,:。！？；，：\r\n]/).pop();
    // Inspect the entire remaining sentence, including commas and colons.
    const tail = after.split(/[.!?;。！？；\r\n]/)[0].trim();
    const exceptions = /\b(?:except|unless|but|however|only|otherwise|other than|provided|if|until|although|yet|instead|kecuali|melainkan|tetapi|namun|hanya|jika|sekiranya|selain|walaupun)\b|除非|除了|除外|以外|但是|但|不過|不过|然而|只有|只要|如果|若|否則|否则|可以|即可|僅|仅/u;
    if (exceptions.test(prefix) || exceptions.test(tail)) return false;

    if (rule.id === "M11") {
      // Secrecy about credentials is distinct from isolating a victim.
      const credentialTail = {
        en: /^(?:your |the )?(?:otp|password|pin|tac|verification code|security code)$/u,
        "zh-Hant": /^(?:你的|您的)?(?:驗證碼|密碼|一次性密碼)$/u,
        "zh-Hans": /^(?:你的|您的)?(?:验证码|密码|一次性密码)$/u,
        ms: /^(?:kod otp|kata laluan|kod tac|nombor pin)(?: anda)?$/u
      };
      const secrecy = /^(?:do not tell anyone|don't tell anyone|不要告訴任何人|不要告诉任何人|jangan beritahu sesiapa)$/u;
      return secrecy.test(pattern) && Boolean(credentialTail[language]?.test(tail));
    }
    if (!["M04", "M05", "M06", "M07", "M10"].includes(rule.id)) return false;
    const negation = {
      en: /(?:^|\s)(?:never|do not|don't)\s+$/u,
      "zh-Hant": /(?:切勿|不要|請勿|不可|不得|禁止)\s*$/u,
      "zh-Hans": /(?:切勿|不要|请勿|不可|不得|禁止)\s*$/u,
      ms: /(?:^|\s)jangan\s+$/u
    };
    // Only allow a small set of harmless endings, not arbitrary prose.
    const safeTail = {
      en: /^(?:(?:with|to) (?:anyone|anybody|anyone else|anybody else)|ever)?$/u,
      "zh-Hant": /^(?:(?:給|予)任何人)?$/u,
      "zh-Hans": /^(?:(?:给|予)任何人)?$/u,
      ms: /^(?:kepada sesiapa(?: pun)?|dengan sesiapa(?: pun)?)?$/u
    };
    return Boolean(negation[language]?.test(prefix) && safeTail[language]?.test(tail));
  }


  /* ==========================================
     FIND RULE MATCHES
     ========================================== */

  function findMatches(text, rule) {

    const languages = new Set();

    let matched = false;

    for (const [language, patterns] of
      Object.entries(rule.patterns)) {

      for (const rawPattern of patterns) {

        const pattern = normalise(rawPattern);

        if (!pattern) continue;

        let start = 0;

        while (start < text.length) {

          const position =
            text.indexOf(pattern, start);

          if (position === -1) break;

          // M14: Match Latin-script keywords as complete words.
if (
  rule.id === "M14" &&
  (language === "en" || language === "ms")
) {
  const before = text[position - 1] || "";
  const after = text[position + pattern.length] || "";

  if (
    /[\p{L}\p{N}_]/u.test(before) ||
    /[\p{L}\p{N}_]/u.test(after)
  ) {
    start = position + pattern.length;
    continue;
  }
} 

          const protectedMatch =
            isProtectiveContext(
              text,
              position,
              pattern,
              rule,
              language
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

     Original URLs are used temporarily for
     local analysis only.

     They are not included in the final result.
     ========================================== */

  function extractURLs(message) {

    // Explicit addresses take precedence over bare domains.
    // Consume email addresses without treating their domains as links.
    const pattern = /(?:https?:|www\.)[^\s<>"'，。！？；、]*|[\p{L}\p{N}._%+\-]+@(?:[\p{L}\p{N}-]+\.)+[\p{L}\p{N}-]+|(?<![\p{L}\p{N}_.@%+\-])(?:[\p{L}\p{N}-]+\.)+(?:xn--[a-z0-9-]+|[\p{L}]{2,63})(?![\p{L}\p{N}_@\-])(?::\d+)?(?:[/?#][^\s<>"'，。！？；、]*)?/giu;

    const matches = Array.from(message.matchAll(pattern), match => match[0])
      .filter(value => /^https?:/i.test(value) || !/^[^/?#]*@/.test(value));

    const cleaned = matches.map(url => {

      let value = /^www\.$/i.test(url) ? url : url.replace(/[.,;!?]+$/g, "");

      // Remove unmatched closing brackets.

      for (const [open, close] of [
        ["(", ")"],
        ["[", "]"],
        ["{", "}"]
      ]) {

        while (value.endsWith(close)) {

          const opens =
            value.split(open).length - 1;

          const closes =
            value.split(close).length - 1;

          if (closes <= opens) break;

          value = value.slice(0, -1);

        }

      }

      return value;

    });

    const unique = Array.from(
      new Set(cleaned.filter(Boolean))
    );

    return {

      urls: unique.slice(0, MAX_URLS),

      total: unique.length,

      truncated: unique.length > MAX_URLS

    };

  }
  /* ==========================================
     LOCAL URL ANALYSIS
     ========================================== */

  function analyseURLs(extracted) {

    const engine = global.ScamShieldURL;

    const results = [];

    let checkedCount = 0;
    let failedCount = 0;

    const available = Boolean(
      engine &&
      typeof engine.analyze === "function"
    );

    for (let i = 0; i < extracted.urls.length; i++) {

      if (!available) {

        failedCount++;

        results.push({
          index: i + 1,
          valid: false,
          classification: "inconclusive",
          reason: "url_engine_unavailable",
          hostname: null,
          findings: []
        });

        continue;

      }

      try {

        const result =
          engine.analyze(extracted.urls[i]);

        if (
          !result ||
          !result.valid ||
          ![
            "suspicious_indicators",
            "caution",
            "no_local_indicators"
          ].includes(result.classification)
        ) {

          failedCount++;

          results.push({

            index: i + 1,

            valid: false,

            classification: "inconclusive",

            reason: "invalid_or_unsupported_url",

            hostname: null,

            findings: []

          });

          continue;

        }

        checkedCount++;

        const classification =
          result.classification ===
            "suspicious_indicators"
            ? "suspicious"
            : result.classification;

        results.push({

          index: i + 1,

          valid: true,

          classification,

          hostname: result.hostname,

          protocol: result.protocol,

          assumedHTTPS:
            result.assumedHTTPS === true,

          brandCheckPerformed:
            result.brandCheckPerformed === true,

          findings: Array.isArray(result.findings)
            ? result.findings.map(finding => ({
                id: finding.id,
                severity: finding.severity
              }))
            : []

        });

      } catch (error) {

        failedCount++;

        results.push({

          index: i + 1,

          valid: false,

          classification: "inconclusive",

          reason: "url_analysis_failed",

          hostname: null,

          findings: []

        });

      }

    }

    let status;

    if (extracted.total === 0) {

      status = "no_visible_urls";

    } else if (!available) {

      status = "unavailable";

    } else if (
      failedCount > 0 ||
      extracted.truncated
    ) {

      status = "incomplete";

    } else {

      status = "completed";

    }

    return {

      engineVersion:
        available ? engine.version : null,

      available,

      status,

      detectedCount: extracted.total,

      checkedCount,

      failedCount,

      uncheckedCount:
        extracted.total - checkedCount,

      truncated: extracted.truncated,

      results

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

  combinations.push({

    id: "C06",
    category: "payment_and_link",
    severity: "low"

  });

}

    if (ids.has("M11") && ids.has("M06")) {

      add("C07", "secrecy_and_payment");

    }

    return combinations;

  }


  /* ==========================================
     M12 — URL FINDINGS
     ========================================== */

  function createURLFinding(urlAnalysis) {

    const suspiciousCount =
      urlAnalysis.results.filter(
        result =>
          result.classification === "suspicious"
      ).length;

    const cautionCount =
      urlAnalysis.results.filter(
        result =>
          result.classification === "caution"
      ).length;

    if (suspiciousCount === 0 &&
        cautionCount === 0) {

      return null;

    }

    return {

      id: "M12",

      category: "suspicious_links",

      severity:
        suspiciousCount > 0 ? "high" : "low",

      suspiciousCount,

      cautionCount

    };

  }


  /* ==========================================
     CLASSIFICATION
     ========================================== */

  function classify(findings) {

    if (findings.some(
      f => f.severity === "high"
    )) {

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


  function combinedClassification(
    findings,
    urlAnalysis
  ) {

    const classification = classify(findings);

    // Never downgrade an existing warning.

    if (
      classification === "suspicious" ||
      classification === "caution"
    ) {

      return classification;

    }

    if (
      urlAnalysis.status === "unavailable" ||
      urlAnalysis.status === "incomplete"
    ) {

      return "inconclusive";

    }

    return classification;

  }


  /* ==========================================
     PROTECTIVE ADVICE
     ========================================== */

  function generateAdvice(findings, urlAnalysis) {

    const ids = new Set(
      findings.map(finding => finding.id)
    );

    const advice = new Set();

    advice.add("pause_and_verify");

    if (urlAnalysis.detectedCount > 0) {

      advice.add(
        "do_not_open_unverified_links"
      );

    }

    if (
     ids.has("M04") ||
     ids.has("M05") ||
     ids.has("M14")
   ) {

      advice.add(
        "do_not_share_sensitive_information"
      );

    }

    if (
      ids.has("M06") ||
      ids.has("M07") ||
      ids.has("M08") ||
      ids.has("M09")
    ) {

      advice.add(
        "do_not_make_unverified_payments"
      );

    }

    if (ids.has("M10")) {

      advice.add(
        "do_not_grant_remote_access"
      );

    }

    if (ids.has("M13")) {

      advice.add(
        "contact_family_using_known_number"
      );

    }

    if (ids.has("M03") || ids.has("M02")) {

      advice.add(
        "contact_organisation_independently"
      );

    }

    if (ids.has("M11")) {

      advice.add(
        "seek_help_from_trusted_person"
      );

    }

    if (
      urlAnalysis.status === "unavailable" ||
      urlAnalysis.status === "incomplete"
    ) {

      advice.add("some_links_not_checked");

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

      urlCount: 0,

      urlAnalysisPerformed: false,

      urlAnalysis: null,

      senderVerified: false,

      onlineReputation: "not_checked",

      advice: [
        "pause_and_verify",
        "no_safety_guarantee"
      ]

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

    if (
      !dictionary ||
      !Array.isArray(dictionary.rules)
    ) {

      return inconclusive("rules_unavailable");

    }


    const findings = [];

    for (const rule of dictionary.rules) {

      const finding = findMatches(text, rule);

      if (finding) {

        findings.push(finding);

      }

    }

    // Avoid overlapping credential warnings.
if (findings.some(f => f.id === "M05")) {
  const index = findings.findIndex(f => f.id === "M14");

  if (index !== -1) {
    findings.splice(index, 1);
  }
}
     
    const extracted = extractURLs(message);

    const combinations = applyCombinations(
      findings,
      extracted.total
    );

    findings.push(...combinations);

    const messageClassification =
      classify(findings);

    const urlAnalysis =
      analyseURLs(extracted);

    const urlFinding =
      createURLFinding(urlAnalysis);

    if (urlFinding) {

      findings.push(urlFinding);

    }

    findings.sort((a, b) =>
      severityWeight[b.severity] -
      severityWeight[a.severity]
    );

    return {

      engineVersion: VERSION,

      rulesVersion: dictionary.version,

      valid: true,

      classification: combinedClassification(
        findings,
        urlAnalysis
      ),

      messageClassification,

      findingCount: findings.length,

      findings,

      urlCount: extracted.total,

      urlExtractionTruncated:
        extracted.truncated,

      urlAnalysisPerformed:
        urlAnalysis.checkedCount > 0,

      urlAnalysis,

      senderVerified: false,

      hiddenLinksChecked: false,

      onlineReputation: "not_checked",

      advice: generateAdvice(
        findings,
        urlAnalysis
      )

    };

  }


  /* ==========================================
     PUBLIC MODULE
     ========================================== */

  global.ScamShieldMessageEngine = Object.freeze({

    version: VERSION,

    maxLength: MAX_LENGTH,

    maxURLs: MAX_URLS,

    analyse

  });

})(globalThis);
