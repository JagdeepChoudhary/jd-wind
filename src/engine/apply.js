/**
 * Injects (or updates) a single <style id="jd-wind"> tag.
 * Has zero knowledge of CSS generation — pure DOM writing.
 */

const STYLE_ID = "jd-wind";

/**
 * @param {string} css
 * @param {Document} [doc=document]
 */
export function applyStyles(css, doc = document) {
    let style = doc.getElementById(STYLE_ID);

    if (!style) {
        style = doc.createElement("style");
        style.id = STYLE_ID;
        doc.head.appendChild(style);
    }

    style.textContent = css;
}