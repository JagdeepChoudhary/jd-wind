// generate.js

// ===== theme defaults =====

const DEFAULT_PALETTE = {
    red: { 50: "#fef2f2", 100: "#fee2e2", 200: "#fecaca", 300: "#fca5a5", 400: "#f87171", 500: "#ef4444", 600: "#dc2626", 700: "#b91c1c", 800: "#991b1b", 900: "#7f1d1d", 950: "#450a0a" },
    orange: { 50: "#fff7ed", 100: "#ffedd5", 200: "#fed7aa", 300: "#fdba74", 400: "#fb923c", 500: "#f97316", 600: "#ea580c", 700: "#c2410c", 800: "#9a3412", 900: "#7c2d12", 950: "#431407" },
    amber: { 50: "#fffbeb", 100: "#fef3c7", 200: "#fde68a", 300: "#fcd34d", 400: "#fbbf24", 500: "#f59e0b", 600: "#d97706", 700: "#b45309", 800: "#92400e", 900: "#78350f", 950: "#451a03" },
    yellow: { 50: "#fefce8", 100: "#fef9c3", 200: "#fef08a", 300: "#fde047", 400: "#facc15", 500: "#eab308", 600: "#ca8a04", 700: "#a16207", 800: "#854d0e", 900: "#713f12", 950: "#422006" },
    lime: { 50: "#f7fee7", 100: "#ecfccb", 200: "#d9f99d", 300: "#bef264", 400: "#a3e635", 500: "#84cc16", 600: "#65a30d", 700: "#4d7c0f", 800: "#3f6212", 900: "#365314", 950: "#1a2e05" },
    green: { 50: "#f0fdf4", 100: "#dcfce7", 200: "#bbf7d0", 300: "#86efac", 400: "#4ade80", 500: "#22c55e", 600: "#16a34a", 700: "#15803d", 800: "#166534", 900: "#14532d", 950: "#052e16" },
    emerald: { 50: "#ecfdf5", 100: "#d1fae5", 200: "#a7f3d0", 300: "#6ee7b7", 400: "#34d399", 500: "#10b981", 600: "#059669", 700: "#047857", 800: "#065f46", 900: "#064e3b", 950: "#022c22" },
    teal: { 50: "#f0fdfa", 100: "#ccfbf1", 200: "#99f6e4", 300: "#5eead4", 400: "#2dd4bf", 500: "#14b8a6", 600: "#0d9488", 700: "#0f766e", 800: "#115e59", 900: "#134e4a", 950: "#042f2e" },
    cyan: { 50: "#ecfeff", 100: "#cffafe", 200: "#a5f3fc", 300: "#67e8f9", 400: "#22d3ee", 500: "#06b6d4", 600: "#0891b2", 700: "#0e7490", 800: "#155e75", 900: "#164e63", 950: "#083344" },
    sky: { 50: "#f0f9ff", 100: "#e0f2fe", 200: "#bae6fd", 300: "#7dd3fc", 400: "#38bdf8", 500: "#0ea5e9", 600: "#0284c7", 700: "#0369a1", 800: "#075985", 900: "#0c4a6e", 950: "#082f49" },
    blue: { 50: "#eff6ff", 100: "#dbeafe", 200: "#bfdbfe", 300: "#93c5fd", 400: "#60a5fa", 500: "#3b82f6", 600: "#2563eb", 700: "#1d4ed8", 800: "#1e40af", 900: "#1e3a8a", 950: "#172554" },
    indigo: { 50: "#eef2ff", 100: "#e0e7ff", 200: "#c7d2fe", 300: "#a5b4fc", 400: "#818cf8", 500: "#6366f1", 600: "#4f46e5", 700: "#4338ca", 800: "#3730a3", 900: "#312e81", 950: "#1e1b4b" },
    violet: { 50: "#f5f3ff", 100: "#ede9fe", 200: "#ddd6fe", 300: "#c4b5fd", 400: "#a78bfa", 500: "#8b5cf6", 600: "#7c3aed", 700: "#6d28d9", 800: "#5b21b6", 900: "#4c1d95", 950: "#2e1065" },
    purple: { 50: "#faf5ff", 100: "#f3e8ff", 200: "#e9d5ff", 300: "#d8b4fe", 400: "#c084fc", 500: "#a855f7", 600: "#9333ea", 700: "#7e22ce", 800: "#6b21a8", 900: "#581c87", 950: "#3b0764" },
    fuchsia: { 50: "#fdf4ff", 100: "#fae8ff", 200: "#f5d0fe", 300: "#f0abfc", 400: "#e879f9", 500: "#d946ef", 600: "#c026d3", 700: "#a21caf", 800: "#86198f", 900: "#701a75", 950: "#4a044e" },
    pink: { 50: "#fdf2f8", 100: "#fce7f3", 200: "#fbcfe8", 300: "#f9a8d4", 400: "#f472b6", 500: "#ec4899", 600: "#db2777", 700: "#be185d", 800: "#9d174d", 900: "#831843", 950: "#500724" },
    rose: { 50: "#fff1f2", 100: "#ffe4e6", 200: "#fecdd3", 300: "#fda4af", 400: "#fb7185", 500: "#f43f5e", 600: "#e11d48", 700: "#be123c", 800: "#9f1239", 900: "#881337", 950: "#4c0519" },
    slate: { 50: "#f8fafc", 100: "#f1f5f9", 200: "#e2e8f0", 300: "#cbd5e1", 400: "#94a3b8", 500: "#64748b", 600: "#475569", 700: "#334155", 800: "#1e293b", 900: "#0f172a", 950: "#020617" },
    gray: { 50: "#f9fafb", 100: "#f3f4f6", 200: "#e5e7eb", 300: "#d1d5db", 400: "#9ca3af", 500: "#6b7280", 600: "#4b5563", 700: "#374151", 800: "#1f2937", 900: "#111827", 950: "#030712" },
    zinc: { 50: "#fafafa", 100: "#f4f4f5", 200: "#e4e4e7", 300: "#d4d4d8", 400: "#a1a1aa", 500: "#71717a", 600: "#52525b", 700: "#3f3f46", 800: "#27272a", 900: "#18181b", 950: "#09090b" },
    neutral: { 50: "#fafafa", 100: "#f5f5f5", 200: "#e5e5e5", 300: "#d4d4d4", 400: "#a3a3a3", 500: "#737373", 600: "#525252", 700: "#404040", 800: "#262626", 900: "#171717", 950: "#0a0a0a" },
    stone: { 50: "#fafaf9", 100: "#f5f5f4", 200: "#e7e5e4", 300: "#d6d3d1", 400: "#a8a29e", 500: "#78716c", 600: "#57534e", 700: "#44403c", 800: "#292524", 900: "#1c1917", 950: "#0c0a09" },
    taupe: { 50: "#f9f7f5", 100: "#f0ece7", 200: "#e0d8cf", 300: "#c9bdb1", 400: "#b09f90", 500: "#97836f", 600: "#7e6b5a", 700: "#68574a", 800: "#57483e", 900: "#4a3e36", 950: "#27201c" },
    mauve: { 50: "#faf5fb", 100: "#f3eaf6", 200: "#e8d5ed", 300: "#d6b4de", 400: "#be8cca", 500: "#a568b4", 600: "#8c4e99", 700: "#753e80", 800: "#623569", 900: "#522e57", 950: "#321535" },
    mist: { 50: "#f4f7f9", 100: "#e8eef3", 200: "#cddce7", 300: "#a8c2d4", 400: "#7da4bc", 500: "#5e89a4", 600: "#4b6f89", 700: "#3d5a70", 800: "#354d5f", 900: "#2f4151", 950: "#1f2d38" },
    olive: { 50: "#f8f9f0", 100: "#eef1da", 200: "#dde3b8", 300: "#c4cf8c", 400: "#aab960", 500: "#8fa040", 600: "#6f7e30", 700: "#566228", 800: "#454f23", 900: "#3b4320", 950: "#1e2310" },
};

const DEFAULT_FONT_SIZES = {
    xs: "12px", sm: "14px", base: "16px", lg: "18px",
    xl: "20px", "2xl": "24px", "3xl": "30px", "4xl": "36px",
    "5xl": "48px", "6xl": "60px", "7xl": "72px", "8xl": "96px",
};

const DEFAULT_BREAKPOINTS = {
    sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px",
};

// ===== CSS escaping =====

function escapeClass(cls) {
    return cls.replace(/[:\[\]().\/,#%+~=^$|*?]/g, "\\$&");
}

// ===== arbitrary values =====

const ARBITRARY_PROP_MAP = {
    w: "width", h: "height", p: "padding", m: "margin",
    bg: "background", text: "color", border: "border-color",
    gap: "gap", rounded: "border-radius", opacity: "opacity",
    z: "z-index", top: "top", left: "left", right: "right", bottom: "bottom",
    "min-w": "min-width", "max-w": "max-width",
    "min-h": "min-height", "max-h": "max-height",
    shadow: "box-shadow", blur: "filter",
    translate: "transform", rotate: "transform",
};

function parseArbitrary(cls) {
    const match = cls.match(/^([a-z-]+)-\[(.+)\]$/);
    if (!match) return null;
    const cssProp = ARBITRARY_PROP_MAP[match[1]];
    if (!cssProp) return null;
    // special: blur-[n] needs filter:blur(n)
    if (match[1] === "blur") return `filter:blur(${match[2]});`;
    return `${cssProp}:${match[2]};`;
}

// ===== spacing =====

const SPACING_DIRS = {
    "": (p) => [p],
    x: (p) => [`${p}-left`, `${p}-right`],
    y: (p) => [`${p}-top`, `${p}-bottom`],
    t: (p) => [`${p}-top`],
    b: (p) => [`${p}-bottom`],
    l: (p) => [`${p}-left`],
    r: (p) => [`${p}-right`],
};

function spacing(cls) {
    const match = cls.match(/^(p|m)([trblxy]?)-(\d+)$/);
    if (!match) return null;
    const [, type, dir, val] = match;
    const px = `${parseInt(val, 10)}px`;
    const prop = type === "p" ? "padding" : "margin";
    const props = SPACING_DIRS[dir]?.(prop);
    return props ? props.map((p) => `${p}:${px};`).join("") : null;
}

// ===== layout =====

const LAYOUT_MAP = {
    flex: "display:flex;",
    "inline-flex": "display:inline-flex;",
    "inline-block": "display:inline-block;",
    grid: "display:grid;",
    block: "display:block;",
    inline: "display:inline;",
    hidden: "display:none;",
    "items-start": "align-items:flex-start;",
    "items-center": "align-items:center;",
    "items-end": "align-items:flex-end;",
    "items-stretch": "align-items:stretch;",
    "items-baseline": "align-items:baseline;",
    "justify-start": "justify-content:flex-start;",
    "justify-center": "justify-content:center;",
    "justify-end": "justify-content:flex-end;",
    "justify-between": "justify-content:space-between;",
    "justify-around": "justify-content:space-around;",
    "justify-evenly": "justify-content:space-evenly;",
    "self-start": "align-self:flex-start;",
    "self-center": "align-self:center;",
    "self-end": "align-self:flex-end;",
    "self-stretch": "align-self:stretch;",
    "flex-col": "flex-direction:column;",
    "flex-col-reverse": "flex-direction:column-reverse;",
    "flex-row": "flex-direction:row;",
    "flex-row-reverse": "flex-direction:row-reverse;",
    "flex-wrap": "flex-wrap:wrap;",
    "flex-nowrap": "flex-wrap:nowrap;",
    "flex-1": "flex:1 1 0%;",
    "flex-auto": "flex:1 1 auto;",
    "flex-none": "flex:none;",
    "flex-grow": "flex-grow:1;",
    "flex-shrink": "flex-shrink:1;",
    "overflow-hidden": "overflow:hidden;",
    "overflow-auto": "overflow:auto;",
    "overflow-scroll": "overflow:scroll;",
    "overflow-visible": "overflow:visible;",
    "overflow-x-auto": "overflow-x:auto;",
    "overflow-y-auto": "overflow-y:auto;",
    "overflow-x-hidden": "overflow-x:hidden;",
    "overflow-y-hidden": "overflow-y:hidden;",
    relative: "position:relative;",
    absolute: "position:absolute;",
    fixed: "position:fixed;",
    sticky: "position:sticky;",
    "inset-0": "top:0;right:0;bottom:0;left:0;",
    // margin auto helpers
    "mx-auto": "margin-left:auto;margin-right:auto;",
    "my-auto": "margin-top:auto;margin-bottom:auto;",
    "ml-auto": "margin-left:auto;",
    "mr-auto": "margin-right:auto;",
    "mt-auto": "margin-top:auto;",
    "mb-auto": "margin-bottom:auto;",
    "m-auto": "margin:auto;",
    // font families
    "font-mono": "font-family:'JetBrains Mono',ui-monospace,monospace;",
    "font-sans": "font-family:system-ui,sans-serif;",
    "font-serif": "font-family:Georgia,serif;",
};

function layout(cls) {
    return LAYOUT_MAP[cls] ?? null;
}

// ===== gap =====

function gap(cls) {
    let match = cls.match(/^gap-x-(\d+)$/);
    if (match) return `column-gap:${parseInt(match[1], 10)}px;`;

    match = cls.match(/^gap-y-(\d+)$/);
    if (match) return `row-gap:${parseInt(match[1], 10)}px;`;

    match = cls.match(/^gap-(\d+)$/);
    if (match) return `gap:${parseInt(match[1], 10)}px;`;

    return null;
}

// ===== grid =====

function grid(cls) {
    let match = cls.match(/^grid-cols-(\d+)$/);
    if (match) return `grid-template-columns:repeat(${match[1]},1fr);`;

    match = cls.match(/^grid-rows-(\d+)$/);
    if (match) return `grid-template-rows:repeat(${match[1]},1fr);`;

    match = cls.match(/^col-span-(\d+)$/);
    if (match) return `grid-column:span ${match[1]}/span ${match[1]};`;

    match = cls.match(/^row-span-(\d+)$/);
    if (match) return `grid-row:span ${match[1]}/span ${match[1]};`;

    return null;
}

// ===== colors =====

function colors(cls, palette) {
    // bg-indigo-500 / text-gray-100 / border-red-300
    let match = cls.match(/^(bg|text|border)-([a-z]+)-(\d{2,3})$/);
    if (match) {
        const [, type, color, shade] = match;
        const value = palette[color]?.[shade];
        if (value) {
            if (type === "bg") return `background:${value};`;
            if (type === "text") return `color:${value};`;
            if (type === "border") return `border-color:${value};`;
        }
    }

    // bg-indigo / text-red → shade 500
    match = cls.match(/^(bg|text)-([a-z]+)$/);
    if (match) {
        const value = palette[match[2]]?.[500];
        if (value) return match[1] === "bg" ? `background:${value};` : `color:${value};`;
    }

    // named: text-white, bg-black, text-transparent, border-white ...
    const NAMED = { white: "#ffffff", black: "#000000", transparent: "transparent", current: "currentColor" };
    match = cls.match(/^(bg|text|border)-(white|black|transparent|current)$/);
    if (match) {
        const v = NAMED[match[2]];
        if (match[1] === "bg") return `background:${v};`;
        if (match[1] === "text") return `color:${v};`;
        if (match[1] === "border") return `border-color:${v};`;
    }

    return null;
}

// ===== border =====

function border(cls) {
    if (cls === "border") return "border-width:1px;border-style:solid;";
    if (cls === "border-t") return "border-top-width:1px;border-top-style:solid;";
    if (cls === "border-b") return "border-bottom-width:1px;border-bottom-style:solid;";
    if (cls === "border-l") return "border-left-width:1px;border-left-style:solid;";
    if (cls === "border-r") return "border-right-width:1px;border-right-style:solid;";

    let match = cls.match(/^border-(\d+)$/);
    if (match) return `border-width:${match[1]}px;border-style:solid;`;

    match = cls.match(/^border-t-(\d+)$/);
    if (match) return `border-top-width:${match[1]}px;border-top-style:solid;`;

    match = cls.match(/^border-b-(\d+)$/);
    if (match) return `border-bottom-width:${match[1]}px;border-bottom-style:solid;`;

    if (cls === "rounded-full") return "border-radius:9999px;";
    if (cls === "rounded-none") return "border-radius:0;";

    match = cls.match(/^rounded(?:-(\d+))?$/);
    if (match) return `border-radius:${match[1] ? `${match[1]}px` : "4px"};`;

    // rounded-t, rounded-b, rounded-l, rounded-r
    match = cls.match(/^rounded-(t|b|l|r)-(\d+)$/);
    if (match) {
        const side = { t: ["top-left", "top-right"], b: ["bottom-left", "bottom-right"], l: ["top-left", "bottom-left"], r: ["top-right", "bottom-right"] }[match[1]];
        return side.map(s => `border-${s}-radius:${match[2]}px;`).join("");
    }

    return null;
}

// ===== typography =====

const TYPOGRAPHY_MAP = {
    "font-bold": "font-weight:700;",
    "font-semibold": "font-weight:600;",
    "font-medium": "font-weight:500;",
    "font-normal": "font-weight:400;",
    "font-light": "font-weight:300;",
    "font-thin": "font-weight:100;",
    italic: "font-style:italic;",
    "not-italic": "font-style:normal;",
    underline: "text-decoration:underline;",
    "no-underline": "text-decoration:none;",
    "line-through": "text-decoration:line-through;",
    uppercase: "text-transform:uppercase;",
    lowercase: "text-transform:lowercase;",
    capitalize: "text-transform:capitalize;",
    "normal-case": "text-transform:none;",
    "text-left": "text-align:left;",
    "text-center": "text-align:center;",
    "text-right": "text-align:right;",
    "text-justify": "text-align:justify;",
    truncate: "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;",
    "text-ellipsis": "text-overflow:ellipsis;",
    "whitespace-nowrap": "white-space:nowrap;",
    "whitespace-normal": "white-space:normal;",
    "whitespace-pre": "white-space:pre;",
    "whitespace-pre-wrap": "white-space:pre-wrap;",
    "break-words": "overflow-wrap:break-word;",
    "break-all": "word-break:break-all;",
    "leading-none": "line-height:1;",
    "leading-tight": "line-height:1.25;",
    "leading-snug": "line-height:1.375;",
    "leading-normal": "line-height:1.5;",
    "leading-relaxed": "line-height:1.625;",
    "leading-loose": "line-height:2;",
    "tracking-tighter": "letter-spacing:-0.075em;",
    "tracking-tight": "letter-spacing:-0.05em;",
    "tracking-normal": "letter-spacing:0;",
    "tracking-wide": "letter-spacing:0.05em;",
    "tracking-wider": "letter-spacing:0.1em;",
    "tracking-widest": "letter-spacing:0.2em;",
};

function typography(cls, fontSizes) {
    if (TYPOGRAPHY_MAP[cls]) return TYPOGRAPHY_MAP[cls];

    if (cls.startsWith("text-")) {
        const size = cls.slice(5);
        if (fontSizes[size]) return `font-size:${fontSizes[size]};`;
    }

    // leading-{number} e.g. leading-6
    const leadMatch = cls.match(/^leading-(\d+)$/);
    if (leadMatch) return `line-height:${parseInt(leadMatch[1], 10) * 4}px;`;

    return null;
}

// ===== size =====

const SIZE_KEYWORDS = {
    full: "100%", screen: "100vw", auto: "auto",
    "1/2": "50%", "1/3": "33.333%", "2/3": "66.667%",
    "1/4": "25%", "3/4": "75%", "1/5": "20%", "2/5": "40%", "3/5": "60%", "4/5": "80%",
};

const MIN_MAX_KEYWORDS = {
    "min-h-screen": "min-height:100vh;",
    "min-h-full": "min-height:100%;",
    "max-h-screen": "max-height:100vh;",
    "max-h-full": "max-height:100%;",
    "min-w-full": "min-width:100%;",
    "max-w-full": "max-width:100%;",
    "max-w-none": "max-width:none;",
    "max-w-xs": "max-width:320px;",
    "max-w-sm": "max-width:384px;",
    "max-w-md": "max-width:448px;",
    "max-w-lg": "max-width:512px;",
    "max-w-xl": "max-width:576px;",
    "max-w-2xl": "max-width:672px;",
    "max-w-3xl": "max-width:768px;",
    "max-w-4xl": "max-width:896px;",
    "max-w-5xl": "max-width:1024px;",
    "max-w-6xl": "max-width:1152px;",
    "max-w-7xl": "max-width:1280px;",
    "max-w-prose": "max-width:65ch;",
    "max-w-screen": "max-width:100vw;",
    "w-screen": "width:100vw;",
    "h-screen": "height:100vh;",
    "w-auto": "width:auto;",
    "h-auto": "height:auto;",
};

function size(cls) {
    if (MIN_MAX_KEYWORDS[cls]) return MIN_MAX_KEYWORDS[cls];

    // min-w-{n} / max-w-{n} / min-h-{n} / max-h-{n}
    let match = cls.match(/^(min|max)-(w|h)-(\d+)$/);
    if (match) {
        const prop = `${match[1]}-${match[2] === "w" ? "width" : "height"}`;
        return `${prop}:${parseInt(match[3], 10)}px;`;
    }

    // w-{n} / h-{n}
    match = cls.match(/^(w|h)-(\d+)$/);
    if (match) return `${match[1] === "w" ? "width" : "height"}:${parseInt(match[2], 10)}px;`;

    // w-full / h-screen / w-1/2 etc.
    match = cls.match(/^(w|h)-(.+)$/);
    if (match && SIZE_KEYWORDS[match[2]]) {
        return `${match[1] === "w" ? "width" : "height"}:${SIZE_KEYWORDS[match[2]]};`;
    }

    return null;
}

// ===== position offsets =====

function position(cls) {
    let match = cls.match(/^(top|right|bottom|left)-(\d+)$/);
    if (match) return `${match[1]}:${parseInt(match[2], 10)}px;`;

    match = cls.match(/^(top|right|bottom|left)-(full|auto)$/);
    if (match) return `${match[1]}:${match[2] === "full" ? "100%" : "auto"};`;

    return null;
}

// ===== effects =====

const EFFECTS_MAP = {
    // shadows
    "shadow-sm": "box-shadow:0 1px 2px rgba(0,0,0,0.5);",
    "shadow": "box-shadow:0 4px 6px -1px rgba(0,0,0,0.5),0 2px 4px -2px rgba(0,0,0,0.4);",
    "shadow-md": "box-shadow:0 10px 20px rgba(0,0,0,0.5);",
    "shadow-lg": "box-shadow:0 20px 40px rgba(0,0,0,0.5);",
    "shadow-xl": "box-shadow:0 30px 60px rgba(0,0,0,0.6);",
    "shadow-2xl": "box-shadow:0 40px 80px rgba(0,0,0,0.7);",
    "shadow-inner": "box-shadow:inset 0 2px 4px rgba(0,0,0,0.4);",
    "shadow-none": "box-shadow:none;",
    // glow helpers
    "glow-indigo": "box-shadow:0 0 30px rgba(99,102,241,0.4);",
    "glow-cyan": "box-shadow:0 0 30px rgba(34,211,238,0.4);",
    "glow-green": "box-shadow:0 0 30px rgba(74,222,128,0.4);",
    // ring
    "ring": "box-shadow:0 0 0 3px rgba(99,102,241,0.5);",
    "ring-1": "box-shadow:0 0 0 1px rgba(99,102,241,0.5);",
    "ring-2": "box-shadow:0 0 0 2px rgba(99,102,241,0.5);",
    "ring-4": "box-shadow:0 0 0 4px rgba(99,102,241,0.5);",
    "ring-inset": "box-shadow:inset 0 0 0 3px rgba(99,102,241,0.5);",
    // blur (filter)
    "blur-none": "filter:blur(0);",
    "blur-sm": "filter:blur(4px);",
    "blur": "filter:blur(8px);",
    "blur-md": "filter:blur(12px);",
    "blur-lg": "filter:blur(16px);",
    "blur-xl": "filter:blur(24px);",
    "blur-2xl": "filter:blur(48px);",
    "blur-3xl": "filter:blur(96px);",
    // backdrop-blur
    "backdrop-blur-sm": "backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);",
    "backdrop-blur": "backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);",
    "backdrop-blur-md": "backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);",
    "backdrop-blur-lg": "backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);",
    "backdrop-blur-xl": "backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);",
};

function effects(cls) {
    return EFFECTS_MAP[cls] ?? null;
}

// ===== misc =====

const MISC_MAP = {
    "cursor-pointer": "cursor:pointer;",
    "cursor-default": "cursor:default;",
    "cursor-not-allowed": "cursor:not-allowed;",
    "cursor-wait": "cursor:wait;",
    "cursor-grab": "cursor:grab;",
    "cursor-text": "cursor:text;",
    "pointer-events-none": "pointer-events:none;",
    "pointer-events-auto": "pointer-events:auto;",
    "select-none": "user-select:none;",
    "select-text": "user-select:text;",
    "select-all": "user-select:all;",
    "appearance-none": "-webkit-appearance:none;appearance:none;",
    "box-border": "box-sizing:border-box;",
    "box-content": "box-sizing:content-box;",
    "resize-none": "resize:none;",
    "resize-y": "resize:vertical;",
    "resize-x": "resize:horizontal;",
    "resize": "resize:both;",
    "list-none": "list-style:none;",
    "list-disc": "list-style:disc;",
    "object-cover": "object-fit:cover;",
    "object-contain": "object-fit:contain;",
    "object-fill": "object-fit:fill;",
    "outline-none": "outline:none;",
    "outline": "outline:2px solid currentColor;",
    "sr-only": "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0;",
    "not-sr-only": "position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal;",
    "isolate": "isolation:isolate;",
    "will-change-transform": "will-change:transform;",
    "will-change-opacity": "will-change:opacity;",
};

function misc(cls) {
    if (MISC_MAP[cls]) return MISC_MAP[cls];

    let match = cls.match(/^opacity-(\d+)$/);
    if (match) return `opacity:${parseInt(match[1], 10) / 100};`;

    match = cls.match(/^z-(\d+)$/);
    if (match) return `z-index:${match[1]};`;

    return null;
}

// ===== transition =====

const TRANSITION_MAP = {
    transition: "transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "transition-none": "transition-property:none;",
    "transition-all": "transition-property:all;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "transition-colors": "transition-property:color,background-color,border-color;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "transition-opacity": "transition-property:opacity;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "transition-transform": "transition-property:transform;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "ease-linear": "transition-timing-function:linear;",
    "ease-in": "transition-timing-function:cubic-bezier(0.4,0,1,1);",
    "ease-out": "transition-timing-function:cubic-bezier(0,0,0.2,1);",
    "ease-in-out": "transition-timing-function:cubic-bezier(0.4,0,0.2,1);",
};

function transition(cls) {
    if (TRANSITION_MAP[cls]) return TRANSITION_MAP[cls];

    let match = cls.match(/^duration-(\d+)$/);
    if (match) return `transition-duration:${match[1]}ms;`;

    match = cls.match(/^delay-(\d+)$/);
    if (match) return `transition-delay:${match[1]}ms;`;

    return null;
}

// ===== transform =====

function transform(cls) {
    let match;
    match = cls.match(/^scale-(\d+)$/);
    if (match) return { var: "--jd-scale", val: `${parseInt(match[1], 10) / 100}` };

    match = cls.match(/^rotate-(-?\d+)$/);
    if (match) return { var: "--jd-rotate", val: `${match[1]}deg` };

    match = cls.match(/^translate-x-(-?\d+)$/);
    if (match) return { var: "--jd-translate-x", val: `${match[1]}px` };

    match = cls.match(/^translate-y-(-?\d+)$/);
    if (match) return { var: "--jd-translate-y", val: `${match[1]}px` };

    return null;
}

function buildTransformRule(tfVar, tfVal) {
    const fn =
        tfVar === "--jd-scale" ? `scale(${tfVal})` :
            tfVar === "--jd-rotate" ? `rotate(${tfVal})` :
                tfVar === "--jd-translate-x" ? `translateX(${tfVal})` :
                    tfVar === "--jd-translate-y" ? `translateY(${tfVal})` : null;
    return fn ? `${tfVar}:${tfVal};transform:${fn};` : "";
}

// ===== variant wrapping =====

function applyVariants(selector, rules, variants, breakpoints) {
    const PSEUDO = {
        hover: ":hover", focus: ":focus", active: ":active",
        "focus-visible": ":focus-visible", "group-hover": ":hover",
    };

    let pseudos = "";
    let darkWrap = false;
    let mediaBp = null;

    for (const v of variants) {
        if (PSEUDO[v]) pseudos += PSEUDO[v];
        else if (v === "dark") darkWrap = true;
        else if (breakpoints[v]) mediaBp = breakpoints[v];
        else return null;
    }

    let rule = `.${selector}${pseudos} { ${rules} }`;
    if (darkWrap) rule = `.jd-dark ${rule}`;
    if (mediaBp) rule = `@media (min-width:${mediaBp}) { ${rule} }`;
    return rule;
}

// ===== pipeline =====

function resolveRules(cls, theme) {
    return (
        parseArbitrary(cls) ??
        spacing(cls) ??
        layout(cls) ??
        gap(cls) ??
        grid(cls) ??
        colors(cls, theme.palette) ??
        border(cls) ??
        typography(cls, theme.fontSizes) ??
        size(cls) ??
        position(cls) ??
        effects(cls) ??
        transition(cls) ??
        misc(cls) ??
        ""
    );
}

// ===== main export =====

export function generateCSS(classes, {
    prefix = "jd-",
    minify = false,
    theme = {},
} = {}) {
    const palette = { ...DEFAULT_PALETTE, ...theme.palette };
    const fontSizes = { ...DEFAULT_FONT_SIZES, ...theme.fontSizes };
    const breakpoints = { ...DEFAULT_BREAKPOINTS, ...theme.breakpoints };

    const resolvedTheme = { palette, fontSizes };
    const unique = [...new Set(classes)];
    let css = "";

    for (const original of unique) {
        if (!original.startsWith(prefix)) continue;

        const withoutPrefix = original.slice(prefix.length);
        const parts = withoutPrefix.split(":");
        const cls = parts[parts.length - 1];
        const variants = parts.slice(0, -1);
        const selector = escapeClass(original);

        const tf = transform(cls);
        if (tf) {
            const rules = buildTransformRule(tf.var, tf.val);
            if (rules) {
                const block = applyVariants(selector, rules, variants, breakpoints);
                if (block) css += block + "\n";
            }
            continue;
        }

        const rules = resolveRules(cls, resolvedTheme);
        if (!rules) continue;

        const block = applyVariants(selector, rules, variants, breakpoints);
        if (block) css += block + "\n";
    }

    return minify ? css.replace(/\s+/g, " ").trim() : css;
}