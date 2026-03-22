import { extractClasses } from "./engine/extract.js";
import { generateCSS } from "./engine/generate.js";
import { applyStyles } from "./engine/apply.js";

// ── core ────────────────────────────────────────────────────────────────────

let rafId = null;

function run(config) {
    const classes = extractClasses();
    const css = generateCSS(classes, config);
    applyStyles(css);
    config.onGenerate?.(css);
}

export function jdwind({ prefix = "jd-", onGenerate } = {}) {
    // cancel any pending frame so rapid calls collapse into one
    if (rafId) cancelAnimationFrame(rafId);

    rafId = requestAnimationFrame(() => {
        run({ prefix, onGenerate });
        rafId = null;
    });
}

// ── boot ────────────────────────────────────────────────────────────────────
//
// Observer must start only after document.body exists.
// Putting observe() at module top-level crashes when loaded in <head>.

let observer = null;

function boot() {
    jdwind();

    observer = new MutationObserver(() => jdwind());

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
        childList: true,
        subtree: true,
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
} else {
    boot();
}

// ── public API ───────────────────────────────────────────────────────────────

/**
 * window.jdwind()          — re-run with default options
 * window.jdwind({ prefix: "tw-" }) — re-run with custom options
 *
 * window.jdwind.stop()     — disconnect the observer (useful in SPAs
 *                            when tearing down a page/component)
 */
jdwind.stop = () => {
    observer?.disconnect();
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
};

window.jdwind = jdwind;