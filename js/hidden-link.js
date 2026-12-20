(() => {
    "use strict";

    const byId = id => document.getElementById(id);
    const language = byId("language");
    const label = byId("input-text");
    const address = byId("input-url");
    const direct = byId("direct-input");
    const output = byId("markdown-output");
    const copy = byId("copy-btn");
    const steps = new Set();
    let words;
    let copyTimer;

    function renderLanguage(code) {
        const previous = words;
        words = hiddenLinkStrings[code] || hiddenLinkStrings.en;
        language.value = document.documentElement.lang = code;
        document.title = words.title + " — Scam Shield";
        language.setAttribute("aria-label", words.language);
        const gap = document.querySelector("button[data-part=nospace]");
        gap.title = words.noGap;
        gap.setAttribute("aria-label", words.noGap);
        document.querySelectorAll("[data-i18n]").forEach(node => {
            const key = node.dataset.i18n;
            node.replaceChildren();
            // Only local translations use *emphasis*. Never parse user text as HTML.
            words[key].split("*").forEach((text, index) => {
                if (index % 2 === 0) return node.append(text);
                const strong = document.createElement("strong");
                if (key === "heading") {
                    strong.className = "font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600";
                }
                strong.textContent = text;
                node.append(strong);
            });
        });
        label.placeholder = words.example + words.sample;
        address.placeholder = words.example + "https://example.com";
        direct.placeholder = words.example + words.sentence;
        if (!previous || label.value === previous.sample) label.value = words.sample;
        if (!previous || direct.value === previous.sentence) direct.value = words.sentence;
        renderBuilder();
        renderDirect();
    }

    function destination(raw) {
        let value = raw.trim();
        if (/[\u0000-\u0020\u007f\\]/.test(value)) return null;
        if (/^[a-z0-9.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(value)) value = "https://" + value;
        if (!/^https?:\/\/[^/?#]/i.test(value)) return null;
        try {
            const url = new URL(value);
            return url.username || url.password ? null : url.href;
        } catch {
            return null;
        }
    }

    function preview(text, raw, tips) {
        const href = destination(raw);
        const node = document.createElement(href ? "a" : "span");
        node.textContent = text;
        if (href) {
            node.href = href;
            node.target = "_blank";
            node.rel = "noopener noreferrer";
            node.className = "text-indigo-600 font-medium underline decoration-indigo-300 decoration-2 underline-offset-4 hover:text-indigo-800 hover:decoration-indigo-600 transition-colors";
            if (!/^https?:\/\//i.test(raw.trim())) tips.add("prefix");
        } else {
            node.className = "text-slate-500";
            tips.add("invalid");
        }
        return node;
    }

    function showTips(id, tips) {
        const area = byId(id);
        area.replaceChildren();
        area.classList.toggle("hidden", !tips.size);
        for (const key of tips) {
            const row = document.createElement("p");
            const [icon, color] = key === "clean" ? ["✅", "bg-emerald-50 border-emerald-200 text-emerald-800"]
                : key === "emptyLabel" ? ["✏️", "bg-blue-50 border-blue-200 text-blue-900"]
                : ["💡", "bg-amber-50 border-amber-200 text-amber-900"];
            row.className = "text-sm p-3.5 rounded-xl border pop-in " + color;
            row.textContent = icon + " " + words[key];
            area.append(row);
        }
    }

    function renderBuilder() {
        const text = label.value.trim() || words.fallback;
        const url = address.value.trim() || "https://example.com";
        const tips = new Set();
        output.replaceChildren();
        for (const [value, color] of [[text, "blue"], [url, "green"]]) {
            const blue = color === "blue";
            const brackets = blue ? "[]" : "()";
            [brackets[0], value, brackets[1]].forEach((part, i) => {
                const span = document.createElement("span");
                span.className = i === 1 ? (blue ? "text-blue-100" : "text-emerald-100")
                    : (blue ? "text-blue-400 font-bold" : "text-emerald-400 font-bold");
                span.textContent = part;
                output.append(span);
            });
        }
        const link = preview(text, url, tips);
        byId("builder-preview").replaceChildren(link);
        byId("panel-builder").classList.toggle("inactive-link", !link.href);
        if (!label.value.trim()) tips.add("emptyLabel");
        showTips("builder-tips", tips);
        resetCopy();
    }

    function renderDirect() {
        const raw = direct.value;
        const area = byId("direct-preview");
        const tips = new Set();
        const count = char => raw.split(char).length - 1;
        if (/\]\s+\(/.test(raw)) tips.add("gap");
        if (count("[") > count("]")) tips.add("missing");
        if (count("[") < count("]")) tips.add("extra");
        if (count("(") > count(")")) tips.add("paren");

        area.replaceChildren();
        let last = 0;
        // Simple inline links, including one level of parentheses in a URL.
        const pattern = /\[([^\[\]\n]+)\]\(((?:[^()\n]|\([^()\n]*\))*)\)/g;
        for (const match of raw.matchAll(pattern)) {
            area.append(raw.slice(last, match.index), preview(match[1], match[2], tips));
            last = match.index + match[0].length;
        }
        area.append(raw ? raw.slice(last) : words.empty);
        if (last && !tips.size) tips.add("clean");
        showTips("direct-tips", tips);
    }

    function resetCopy() {
        clearTimeout(copyTimer);
        copy.classList.remove("copied");
        byId("copy-text").textContent = words.copy;
    }

    copy.addEventListener("click", async () => {
        const text = output.textContent;
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const selection = window.getSelection();
            selection.selectAllChildren(output);
            let copied = false;
            try { copied = document.execCommand("copy"); } catch { /* Leave the text selected. */ }
            if (!copied) {
                byId("copy-text").textContent = words.manual;
                return;
            }
            selection.removeAllRanges();
        }
        resetCopy();
        byId("copy-text").textContent = words.copied;
        copy.classList.add("copied");
        completeStep(2);
        copyTimer = setTimeout(resetCopy, 1800);
    });

    const tabs = [...document.querySelectorAll("[role=tab]")];
    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => {
            for (const item of tabs) {
                item.setAttribute("aria-selected", String(item === tab));
                item.tabIndex = item === tab ? 0 : -1;
                byId(item.getAttribute("aria-controls")).classList.toggle("hidden", item !== tab);
            }
            if (index === 1) completeStep(3);
        });
        tab.addEventListener("keydown", event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            tabs[1 - index].click();
            tabs[1 - index].focus();
        });
    });

    // Highlight a matching explanation without changing native link behaviour.
    const ringMap = {
        label: "highlight-ring-blue",
        nospace: "highlight-ring-amber",
        url: "highlight-ring-emerald"
    };

    function clearAnatomyHighlights() {
        ["label", "nospace", "url"].forEach(key => {
            const card = document.getElementById(`card-${key}`);
            card.classList.remove(ringMap[key], "active");
        });
    }

    document.querySelectorAll("[data-part]").forEach(el => {
        const part = el.dataset.part;
        const activate = () => {
            clearAnatomyHighlights();
            const card = document.getElementById(`card-${part}`);
            if (card) card.classList.add(ringMap[part], "active");
        };
        el.addEventListener("mouseenter", activate);
        el.addEventListener("focus", activate);
        el.addEventListener("blur", clearAnatomyHighlights);
        el.addEventListener("click", activate);
        el.addEventListener("mouseleave", clearAnatomyHighlights);
    });

    function completeStep(num) {
        if (steps.has(num)) return;
        steps.add(num);
        const card = byId("step-" + num);
        const icon = byId("step-" + num + "-icon");
        card.classList.remove("border-slate-100", "bg-slate-50/60");
        card.classList.add("border-emerald-200", "bg-emerald-50/60");
        icon.classList.remove("border-slate-300", "bg-white", "text-slate-400");
        icon.classList.add("border-emerald-500", "bg-emerald-500", "text-white", "check-bounce");
        icon.textContent = "✓";
        byId("progress-count").textContent = steps.size;
        if (steps.size === 3) {
            const badge = byId("progress-badge");
            badge.classList.remove("bg-slate-100", "text-slate-700");
            badge.classList.add("bg-emerald-100", "text-emerald-800");
            byId("celebration-banner").classList.remove("hidden");
        }
    }

    label.addEventListener("input", () => {
        if (label.value.trim() && label.value !== words.sample) completeStep(1);
        renderBuilder();
    });
    address.addEventListener("input", renderBuilder);
    direct.addEventListener("input", renderDirect);
    language.addEventListener("change", () => {
        renderLanguage(language.value);
        try { localStorage.setItem("scamShieldLanguage", language.value); } catch { /* Session only. */ }
    });

    function loadLanguage() {
        let code;
        try { code = localStorage.getItem("scamShieldLanguage"); } catch { /* English fallback. */ }
        renderLanguage(Object.prototype.hasOwnProperty.call(hiddenLinkStrings, code) ? code : "en");
    }
    loadLanguage();
    window.addEventListener("pageshow", event => {
        if (event.persisted) loadLanguage();
    });
})();
