/**
 * Extract all unique class names from DOM
 */
export function extractClasses(doc = document) {
    const seen = new Set();

    const elements = doc.querySelectorAll("[class]");

    elements.forEach(el => {
        el.className.split(/\s+/).forEach(cls => {
            if (cls) seen.add(cls);
        });
    });

    return [...seen];
}
