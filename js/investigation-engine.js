/* ==========================================
   SCAM SHIELD
   Unified Investigation Engine
   Version: 1.0.0-dev.2
      
   Automatic input classification
   Local URL and message analysis

   No network requests
   No external API
   No message storage
   ========================================== */

(function (global) {

  "use strict";

  const VERSION = "1.0.0-dev.2";
  const MAX_LENGTH = 30000;


  /* ==========================================
     IDENTIFY INPUT TYPE
     ========================================== */

  function identifyInput(input) {

    if (typeof input !== "string") {
      return "invalid";
    }

    const text = input.trim();

    if (!text) {
      return "empty";
    }

    // Route incomplete WWW addresses to URL validation.

    if (/^www\.$/i.test(text)) {
      return "url";
    }

    // A message containing whitespace is
    // normally handled by the message engine.

    if (/\s/.test(text)) {
      return "message";
    }

    // Explicit URL or URI scheme.
    // Unsupported schemes will be rejected
    // by the URL engine.

    if (/^[a-z][a-z0-9+.-]*:/i.test(text)) {
      return "url";
    }

    // Protocol-relative website address.

    if (text.startsWith("//")) {
      return "url";
    }

    // Bare IPv4 address.

    if (
      /^(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:[/?#].*)?$/
        .test(text)
    ) {
      return "url";
    }

    // Bracketed IPv6 address.

    if (
      /^\[[0-9a-f:.]+\](?::\d+)?(?:[/?#].*)?$/i
        .test(text)
    ) {
      return "url";
    }

    // Bare domain or internationalised domain.
    // Require a recognisable domain structure.

    if (
      /^(?:[\p{L}\p{N}-]+\.)+(?:[\p{L}]{2,63}|xn--[a-z0-9-]+)\.?(?::\d+)?(?:[/?#].*)?$/iu
        .test(text)
    ) {
      return "url";
    }

    return "message";

  }


  /* ==========================================
     INCONCLUSIVE RESULT
     ========================================== */

  function inconclusive(reason, inputType = "unknown") {

    return {

      engineVersion: VERSION,

      valid: false,

      inputType,

      classification: "inconclusive",

      reason,

      findingCount: 0,

      findings: [],

      urlAnalysis: null,

      messageAnalysis: null,

      senderVerified: false,

      hiddenLinksChecked: false,

      onlineReputation: "not_checked",

      advice: [
        "pause_and_verify",
        "no_safety_guarantee"
      ]

    };

  }


  /* ==========================================
     NORMALISE CLASSIFICATION
     ========================================== */

  function normaliseClassification(value) {

    switch (value) {

      case "suspicious_indicators":
      case "suspicious":
        return "suspicious";

      case "caution":
        return "caution";

      case "no_local_indicators":
        return "no_local_indicators";

      default:
        return "inconclusive";

    }

  }


  /* ==========================================
     SINGLE URL INVESTIGATION
     ========================================== */

  function investigateURL(input) {

    const engine = global.ScamShieldURL;

    if (
      !engine ||
      typeof engine.analyze !== "function"
    ) {

      return inconclusive(
        "url_engine_unavailable",
        "url"
      );

    }

    let result;

    try {

      result = engine.analyze(input);

    } catch (error) {

      return inconclusive(
        "url_analysis_failed",
        "url"
      );

    }

    if (!result || !result.valid) {

      return inconclusive(
        "invalid_or_unsupported_url",
        "url"
      );

    }

    const classification =
      normaliseClassification(
        result.classification
      );

    const findings = Array.isArray(result.findings)
      ? result.findings.map(finding => ({

          id: finding.id,

          severity: finding.severity,

          source: "url"

        }))
      : [];

    const advice = [

      "pause_and_verify",

      "do_not_open_unverified_links",

      "no_safety_guarantee"

    ];

    return {

      engineVersion: VERSION,

      valid: true,

      inputType: "url",

      classification,

      findingCount: findings.length,

      findings,

      urlAnalysis: {

        engineVersion: result.engineVersion,

        status: "completed",

        detectedCount: 1,

        checkedCount: 1,

        failedCount: 0,

        uncheckedCount: 0,

        truncated: false,

        results: [{

          index: 1,

          valid: true,

          classification,

          hostname: result.hostname,

          protocol: result.protocol,

          assumedHTTPS:
            result.assumedHTTPS === true,

          brandCheckPerformed:
            result.brandCheckPerformed === true,

          findings

        }]

      },

      messageAnalysis: null,

      senderVerified: false,

      hiddenLinksChecked: false,

      onlineReputation: "not_checked",

      advice

    };

  }


  /* ==========================================
     MESSAGE INVESTIGATION
     ========================================== */

  function investigateMessage(input) {

    const engine =
      global.ScamShieldMessageEngine;

    if (
      !engine ||
      typeof engine.analyse !== "function"
    ) {

      return inconclusive(
        "message_engine_unavailable",
        "message"
      );

    }

    let result;

    try {

      result = engine.analyse(input);

    } catch (error) {

      return inconclusive(
        "message_analysis_failed",
        "message"
      );

    }

    if (!result || !result.valid) {

      return inconclusive(
        result?.reason || "invalid_message",
        "message"
      );

    }

    const findings = Array.isArray(result.findings)
      ? result.findings.map(finding => ({

          id: finding.id,

          category: finding.category,

          severity: finding.severity,

          source: finding.id === "M12"
            ? "url"
            : "message"

        }))
      : [];

    const advice = Array.isArray(result.advice)
      ? Array.from(new Set(result.advice))
      : [
          "pause_and_verify",
          "no_safety_guarantee"
        ];

    return {

      engineVersion: VERSION,

      valid: true,

      inputType: "message",

      classification:
        normaliseClassification(
          result.classification
        ),

      findingCount: findings.length,

      findings,

      urlAnalysis:
        result.urlAnalysis || null,

      messageAnalysis: {

        engineVersion:
          result.engineVersion,

        rulesVersion:
          result.rulesVersion,

        classification:
          result.messageClassification,

        status: "completed"

      },

      senderVerified: false,

      hiddenLinksChecked: false,

      onlineReputation: "not_checked",

      advice

    };

  }


  /* ==========================================
     MAIN INVESTIGATION FUNCTION
     ========================================== */

  function investigate(input) {

    if (typeof input !== "string") {

      return inconclusive("invalid_input");

    }

    if (input.length > MAX_LENGTH) {

      return inconclusive("input_too_long");

    }

    const inputType = identifyInput(input);

    switch (inputType) {

      case "empty":

        return inconclusive("empty_input");

      case "invalid":

        return inconclusive("invalid_input");

      case "url":

        return investigateURL(input);

      case "message":

        return investigateMessage(input);

      default:

        return inconclusive("unknown_input");

    }

  }


  /* ==========================================
     PUBLIC MODULE
     ========================================== */

  global.ScamShieldInvestigation =
    Object.freeze({

      version: VERSION,

      maxLength: MAX_LENGTH,

      identifyInput,

      investigate

    });

})(globalThis);
