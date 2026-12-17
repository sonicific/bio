import type { RichTextSegment } from "@/lib/mintify-data";

interface ActiveTextStyle {
  /** Raw normalized hex color (`#rrggbb`), or `undefined` for default/black */
  color?: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikethrough: boolean;
}

const DEFAULT_STYLE: ActiveTextStyle = {
  color: undefined,
  bold: false,
  italic: false,
  underline: false,
  strikethrough: false,
};

const NAMED_COLORS: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  green: "#008000",
  blue: "#0000ff",
  yellow: "#ffff00",
  orange: "#ffa500",
  purple: "#800080",
  pink: "#ffc0cb",
  cyan: "#00ffff",
  magenta: "#ff00ff",
  gray: "#808080",
  grey: "#808080",
  crimson: "#dc143c",
  gold: "#ffd700",
  teal: "#008080",
  navy: "#000080",
  maroon: "#800000",
  olive: "#808000",
  lime: "#00ff00",
};

const NAMED_HTML_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
  bull: "•",
  middot: "·",
  copy: "©",
  reg: "®",
  trade: "™",
  euro: "€",
  pound: "£",
  yen: "¥",
};

export function decodeHtmlEntities(input: string): string {
  if (!input || !input.includes("&")) return input;
  return input.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (full, entity: string) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const code = Number.parseInt(entity.slice(2), 16);
      if (Number.isFinite(code) && code > 0 && code <= 0x10ffff) {
        try {
          return String.fromCodePoint(code);
        } catch {
          return full;
        }
      }
      return full;
    }
    if (entity.startsWith("#")) {
      const code = Number.parseInt(entity.slice(1), 10);
      if (Number.isFinite(code) && code > 0 && code <= 0x10ffff) {
        try {
          return String.fromCodePoint(code);
        } catch {
          return full;
        }
      }
      return full;
    }
    const lower = entity.toLowerCase();
    return NAMED_HTML_ENTITIES[lower] ?? full;
  });
}

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function rgbToHex(r: number, g: number, b: number): string {
  const hex = (v: number) => clampByte(v).toString(16).padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

function parseCssColorToHex(raw: string | undefined): string | null {
  if (!raw) return null;
  const val = raw.trim().toLowerCase();
  if (!val || val === "inherit" || val === "initial" || val === "transparent") {
    return null;
  }

  if (NAMED_COLORS[val]) {
    return NAMED_COLORS[val];
  }

  const hex6 = val.match(/^#([0-9a-f]{6})$/i);
  if (hex6) {
    return `#${hex6[1].toLowerCase()}`;
  }

  const hex3 = val.match(/^#([0-9a-f]{3})$/i);
  if (hex3) {
    const [r, g, b] = hex3[1];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }

  const rgb = val.match(
    /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*[\d.]+)?\s*\)$/i,
  );
  if (rgb) {
    return rgbToHex(Number(rgb[1]), Number(rgb[2]), Number(rgb[3]));
  }

  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.slice(1);
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
        break;
      case gn:
        h = ((bn - rn) / d + 2) / 6;
        break;
      default:
        h = ((rn - gn) / d + 4) / 6;
        break;
    }
  }

  return [h * 360, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hn = ((h % 360) + 360) % 360 / 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };
  return [
    clampByte(hue2rgb(hn + 1 / 3) * 255),
    clampByte(hue2rgb(hn) * 255),
    clampByte(hue2rgb(hn - 1 / 3) * 255),
  ];
}

function relativeLuminance(r: number, g: number, b: number): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(lum1: number, lum2: number): number {
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

const WHITE_LUM = 1.0;
// Representative dark glass card surface (~#121622)
const DARK_SURFACE_LUM = relativeLuminance(18, 22, 34);

/**
 * Adapts a Google Sheets hex text color so it stays vivid and legible on both
 * light frosted cards and dark themed cards.
 * - Preserves the exact user color on light cards unless contrast against white is too low (< 3.5, e.g. yellow/cyan).
 * - Lifts dark/saturated colors on dark cards (e.g. `#ff0000`, `#990000`, `#0000ff`) so contrast reaches >= 5.6:1.
 */
function adaptColorForModes(hex: string): { light: string; dark: string } {
  const [r, g, b] = hexToRgb(hex);
  const baseLum = relativeLuminance(r, g, b);
  const [h, s, l] = rgbToHsl(r, g, b);

  // Light mode: keep exact sheet color unless unreadable on white
  let lightHex = hex;
  if (contrastRatio(WHITE_LUM, baseLum) < 3.5) {
    let targetL = l;
    for (let step = 0; step < 30; step++) {
      targetL = Math.max(0.18, targetL - 0.025);
      const [nr, ng, nb] = hslToRgb(h, Math.min(1, s * 1.04), targetL);
      if (contrastRatio(WHITE_LUM, relativeLuminance(nr, ng, nb)) >= 4.4) {
        lightHex = rgbToHex(nr, ng, nb);
        break;
      }
      lightHex = rgbToHex(nr, ng, nb);
    }
  }

  // Dark mode: lift lightness when contrast against dark card is below 5.6
  let darkHex = hex;
  if (contrastRatio(DARK_SURFACE_LUM, baseLum) < 5.6) {
    let targetL = l;
    // Keep high saturation so lifted reds/blues stay vibrant rather than chalky
    const targetS = s > 0.15 ? Math.min(1, Math.max(s, 0.78)) : s;
    for (let step = 0; step < 32; step++) {
      targetL = Math.min(0.86, targetL + 0.025);
      const [nr, ng, nb] = hslToRgb(h, targetS, targetL);
      if (contrastRatio(DARK_SURFACE_LUM, relativeLuminance(nr, ng, nb)) >= 5.8) {
        darkHex = rgbToHex(nr, ng, nb);
        break;
      }
      darkHex = rgbToHex(nr, ng, nb);
    }
  }

  return { light: lightHex, dark: darkHex };
}

/**
 * Treats pure/default Google Sheets black (`#000000`) and near-black neutral ink
 * as "unstyled default" so regular uncolored description text naturally inherits the active theme.
 */
function isDefaultSheetTextColor(hex: string): boolean {
  const [r, g, b] = hexToRgb(hex);
  return r <= 24 && g <= 24 && b <= 24;
}

function applyCssDeclarations(
  base: ActiveTextStyle,
  cssText: string,
): ActiveTextStyle {
  const next: ActiveTextStyle = { ...base };
  const decls = cssText.split(";");

  for (const decl of decls) {
    const colonIdx = decl.indexOf(":");
    if (colonIdx === -1) continue;
    const prop = decl.slice(0, colonIdx).trim().toLowerCase();
    const val = decl
      .slice(colonIdx + 1)
      .replace(/!important/gi, "")
      .trim()
      .toLowerCase();
    if (!prop || !val) continue;

    if (prop === "color") {
      const parsed = parseCssColorToHex(val);
      if (parsed) {
        next.color = isDefaultSheetTextColor(parsed) ? undefined : parsed;
      }
    } else if (prop === "font-weight") {
      if (val === "bold" || val === "bolder") {
        next.bold = true;
      } else if (val === "normal" || val === "lighter") {
        next.bold = false;
      } else {
        const weight = Number.parseInt(val, 10);
        if (Number.isFinite(weight)) {
          next.bold = weight >= 600;
        }
      }
    } else if (prop === "font-style") {
      if (val === "italic" || val === "oblique") {
        next.italic = true;
      } else if (val === "normal") {
        next.italic = false;
      }
    } else if (prop === "text-decoration" || prop === "text-decoration-line") {
      if (val === "none") {
        next.underline = false;
        next.strikethrough = false;
      } else {
        if (val.includes("underline")) next.underline = true;
        if (val.includes("line-through")) next.strikethrough = true;
      }
    }
  }

  return next;
}

function extractCellClassStyles(html: string): Map<string, ActiveTextStyle> {
  const map = new Map<string, ActiveTextStyle>();
  const styleBlockRegex = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let styleMatch: RegExpExecArray | null;

  while ((styleMatch = styleBlockRegex.exec(html)) !== null) {
    const css = styleMatch[1];
    const ruleRegex = /\.ritz\s+\.waffle\s+\.(s\d+)\s*\{([^}]+)\}/gi;
    let ruleMatch: RegExpExecArray | null;
    while ((ruleMatch = ruleRegex.exec(css)) !== null) {
      const className = ruleMatch[1];
      const declarations = ruleMatch[2];
      map.set(className, applyCssDeclarations(DEFAULT_STYLE, declarations));
    }
  }

  return map;
}

function extractAttr(attrs: string, name: string): string | null {
  const regex = new RegExp(
    `\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i",
  );
  const match = attrs.match(regex);
  if (!match) return null;
  return match[1] ?? match[2] ?? match[3] ?? null;
}

function stylesMatch(a: ActiveTextStyle, b: ActiveTextStyle): boolean {
  return (
    a.color === b.color &&
    a.bold === b.bold &&
    a.italic === b.italic &&
    a.underline === b.underline &&
    a.strikethrough === b.strikethrough
  );
}

function parseCellInnerHtmlToSegments(
  innerHtml: string,
  cellBaseStyle: ActiveTextStyle,
): { plainText: string; segments: RichTextSegment[]; hasFormatting: boolean } {
  const rawRuns: Array<{ text: string; style: ActiveTextStyle }> = [];
  const styleStack: ActiveTextStyle[] = [cellBaseStyle];
  const tagStack: string[] = [];

  const tokenRegex = /<(\/?)([a-z0-9]+)([^>]*)>|([^<]+)/gi;
  let tokenMatch: RegExpExecArray | null;

  const pushText = (text: string) => {
    if (!text) return;
    const active = styleStack[styleStack.length - 1] ?? cellBaseStyle;
    const prev = rawRuns[rawRuns.length - 1];
    if (prev && stylesMatch(prev.style, active)) {
      prev.text += text;
    } else {
      rawRuns.push({ text, style: { ...active } });
    }
  };

  while ((tokenMatch = tokenRegex.exec(innerHtml)) !== null) {
    const isClose = tokenMatch[1] === "/";
    const tagName = tokenMatch[2]?.toLowerCase();
    const attrs = tokenMatch[3] || "";
    const textChunk = tokenMatch[4];

    if (textChunk !== undefined) {
      pushText(decodeHtmlEntities(textChunk));
      continue;
    }

    if (!tagName) continue;

    if (tagName === "br") {
      if (!isClose) pushText("\n");
      continue;
    }

    // Ignore self-closing tags
    if (!isClose && /\/\s*$/.test(attrs)) {
      continue;
    }

    if (isClose) {
      // Pop down to matching tag if present on stack
      const idx = tagStack.lastIndexOf(tagName);
      if (idx !== -1) {
        tagStack.splice(idx);
        styleStack.splice(idx + 1);
      }
      continue;
    }

    const current = styleStack[styleStack.length - 1] ?? cellBaseStyle;
    let nextStyle: ActiveTextStyle = { ...current };

    if (tagName === "b" || tagName === "strong") {
      nextStyle.bold = true;
    } else if (tagName === "i" || tagName === "em") {
      nextStyle.italic = true;
    } else if (tagName === "u") {
      nextStyle.underline = true;
    } else if (tagName === "s" || tagName === "strike" || tagName === "del") {
      nextStyle.strikethrough = true;
    }

    const inlineStyleAttr = extractAttr(attrs, "style");
    if (inlineStyleAttr) {
      nextStyle = applyCssDeclarations(nextStyle, decodeHtmlEntities(inlineStyleAttr));
    }

    tagStack.push(tagName);
    styleStack.push(nextStyle);
  }

  // Trim leading whitespace from first non-empty run and trailing whitespace from last non-empty run
  while (rawRuns.length > 0) {
    rawRuns[0].text = rawRuns[0].text.replace(/^[ \t\r\n]+/, "");
    if (rawRuns[0].text.length === 0) {
      rawRuns.shift();
    } else {
      break;
    }
  }
  while (rawRuns.length > 0) {
    const last = rawRuns[rawRuns.length - 1];
    last.text = last.text.replace(/[ \t\r\n]+$/, "");
    if (last.text.length === 0) {
      rawRuns.pop();
    } else {
      break;
    }
  }

  let hasFormatting = false;
  const segments: RichTextSegment[] = [];
  let plainText = "";

  for (const run of rawRuns) {
    plainText += run.text;
    const seg: RichTextSegment = { text: run.text };

    if (run.style.color) {
      const adapted = adaptColorForModes(run.style.color);
      seg.color = adapted.light;
      if (adapted.dark !== adapted.light) {
        seg.darkColor = adapted.dark;
      }
      hasFormatting = true;
    }
    if (run.style.bold) {
      seg.bold = true;
      hasFormatting = true;
    }
    if (run.style.italic) {
      seg.italic = true;
      hasFormatting = true;
    }
    if (run.style.underline) {
      seg.underline = true;
      hasFormatting = true;
    }
    if (run.style.strikethrough) {
      seg.strikethrough = true;
      hasFormatting = true;
    }
    if (run.text.includes("\n")) {
      hasFormatting = true;
    }

    segments.push(seg);
  }

  return { plainText, segments, hasFormatting };
}

export interface ParsedRichCell {
  plainText: string;
  segments: RichTextSegment[];
}

export interface ParsedSheetRichColumns {
  /** 0-based spreadsheet row index -> parsed rich text for Column 2 (index 1) */
  byRowIndex: Map<number, ParsedRichCell>;
  /** Normalized plain text -> parsed rich text fallback when row indices differ */
  byNormalizedText: Map<string, RichTextSegment[]>;
}

export function normalizePlainTextForMatch(text: string): string {
  return text.replace(/\r\n?/g, "\n").replace(/\s+/g, " ").trim();
}

/**
 * Extracts rich-text formatting for Column 2 (index 1, from Row 2 onwards) from
 * Google Sheets' public `htmlview/sheet?headers=false&gid=...` HTML export.
 */
export function parseSheetCol2RichTextFromHtml(
  html: string,
): ParsedSheetRichColumns {
  const byRowIndex = new Map<number, ParsedRichCell>();
  const byNormalizedText = new Map<string, RichTextSegment[]>();

  const tbodyMatch = html.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i);
  if (!tbodyMatch) {
    return { byRowIndex, byNormalizedText };
  }

  const classStyles = extractCellClassStyles(html);
  const tbody = tbodyMatch[1];
  const trRegex = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
  let trMatch: RegExpExecArray | null;
  let sequentialRowIdx = 0;

  while ((trMatch = trRegex.exec(tbody)) !== null) {
    const trContent = trMatch[1];

    // Prefer Google Sheets' authoritative 0-based row ID (`id="<gid>R<rowIndex>"`)
    const rowIdMatch = trContent.match(/<th\b[^>]*\bid=["'][^"']*R(\d+)["']/i);
    const rowIndex = rowIdMatch
      ? Number.parseInt(rowIdMatch[1], 10)
      : sequentialRowIdx;
    sequentialRowIdx++;

    // Only apply to Row 2 onwards (rowIndex >= 1)
    if (rowIndex < 1) continue;

    // Walk <td> cells accounting for colspan to accurately locate Column 2 (colIdx === 1)
    const tdRegex = /<td\b([^>]*)>([\s\S]*?)<\/td>/gi;
    let tdMatch: RegExpExecArray | null;
    let colIdx = 0;

    while ((tdMatch = tdRegex.exec(trContent)) !== null) {
      const tdAttrs = tdMatch[1] || "";
      const tdInner = tdMatch[2] || "";
      const colspanRaw = extractAttr(tdAttrs, "colspan");
      const colspan = Math.max(1, Number.parseInt(colspanRaw || "1", 10) || 1);

      if (colIdx === 1) {
        const classAttr = extractAttr(tdAttrs, "class") || "";
        const classTokens = classAttr.split(/\s+/).filter(Boolean);
        let cellBaseStyle: ActiveTextStyle = { ...DEFAULT_STYLE };
        for (const cls of classTokens) {
          const found = classStyles.get(cls);
          if (found) {
            cellBaseStyle = { ...found };
            break;
          }
        }
        const tdInlineStyle = extractAttr(tdAttrs, "style");
        if (tdInlineStyle) {
          cellBaseStyle = applyCssDeclarations(
            cellBaseStyle,
            decodeHtmlEntities(tdInlineStyle),
          );
        }

        const parsed = parseCellInnerHtmlToSegments(tdInner, cellBaseStyle);
        if (parsed.plainText && parsed.hasFormatting && parsed.segments.length > 0) {
          byRowIndex.set(rowIndex, {
            plainText: parsed.plainText,
            segments: parsed.segments,
          });
          const normKey = normalizePlainTextForMatch(parsed.plainText);
          if (normKey && !byNormalizedText.has(normKey)) {
            byNormalizedText.set(normKey, parsed.segments);
          }
        }
        break;
      }

      colIdx += colspan;
      if (colIdx > 1) break;
    }
  }

  return { byRowIndex, byNormalizedText };
}
