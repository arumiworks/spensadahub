interface SeedSvgSpec {
  code: string;
  title: string;
  subtitle: string;
  badge: string;
  formatLabel: string;
  dimensionsLabel: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  bgSoftHex: string;
  viewWidth: number;
  viewHeight: number;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (`${current} ${w}`.length <= maxChars) {
      current = `${current} ${w}`;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

export function renderSeedTemplateSvg(spec: SeedSvgSpec): string {
  const w = spec.viewWidth;
  const h = spec.viewHeight;
  const isWide = w / h >= 2.2;
  const isTall = h / w >= 1.3;
  const titleLines = wrapLines(spec.title, isWide ? 36 : isTall ? 18 : 24);
  const baseFont = Math.max(20, Math.round(Math.min(w, h) * (isWide ? 0.14 : 0.068)));
  const subFont = Math.max(13, Math.round(baseFont * 0.48));
  const pad = Math.round(Math.min(w, h) * (isWide ? 0.12 : 0.08));

  const titleEls = titleLines
    .map((line, i) => {
      const yPos = isWide
        ? Math.round(h * 0.48) + i * Math.round(baseFont * 1.18)
        : isTall
          ? Math.round(h * 0.42) + i * Math.round(baseFont * 1.22)
          : Math.round(h * 0.44) + i * Math.round(baseFont * 1.2);
      return `<text x="${pad}" y="${yPos}" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="800" font-size="${baseFont}" fill="#FFFFFF">${escapeXml(line)}</text>`;
    })
    .join("\n  ");

  const decorR = Math.round(Math.min(w, h) * 0.42);
  const badgeW = Math.min(w - pad * 2, Math.round(spec.badge.length * subFont * 0.68 + 36));
  const badgeH = Math.round(subFont * 2.1);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none">
  <defs>
    <linearGradient id="bg-${escapeXml(spec.code)}" x1="0" y1="0" x2="${w}" y2="${h}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${spec.primaryHex}"/>
      <stop offset="100%" stop-color="${spec.secondaryHex}"/>
    </linearGradient>
    <pattern id="grid-${escapeXml(spec.code)}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg-${escapeXml(spec.code)})"/>
  <rect width="${w}" height="${h}" fill="url(#grid-${escapeXml(spec.code)})"/>
  <circle cx="${w - Math.round(decorR * 0.35)}" cy="${Math.round(decorR * 0.35)}" r="${decorR}" fill="${spec.accentHex}" fill-opacity="0.16"/>
  <circle cx="${w - Math.round(decorR * 0.8)}" cy="${h}" r="${Math.round(decorR * 0.72)}" fill="#FFFFFF" fill-opacity="0.08"/>
  <rect x="${Math.round(pad * 0.45)}" y="${Math.round(pad * 0.45)}" width="${w - Math.round(pad * 0.9)}" height="${h - Math.round(pad * 0.9)}" rx="16" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2"/>

  <!-- School Header -->
  <g transform="translate(${pad}, ${pad})">
    <rect width="${badgeW}" height="${badgeH}" rx="${Math.round(badgeH / 2)}" fill="${spec.accentHex}" fill-opacity="0.95"/>
    <text x="${Math.round(badgeW / 2)}" y="${Math.round(badgeH * 0.67)}" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="800" font-size="${Math.round(subFont * 0.85)}" fill="#2C6284">${escapeXml(spec.badge)}</text>
  </g>

  <text x="${w - pad}" y="${pad + Math.round(subFont * 1.1)}" text-anchor="end" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="700" font-size="${Math.round(subFont * 0.85)}" fill="#FFFFFF" fill-opacity="0.88">SMP NEGERI 1 DAWE • PRIMA</text>

  <!-- Main Title -->
  ${titleEls}

  <!-- Subtitle & Footer Specs -->
  <text x="${pad}" y="${h - pad - Math.round(subFont * 1.5)}" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="600" font-size="${subFont}" fill="${spec.bgSoftHex}" fill-opacity="0.95">${escapeXml(spec.subtitle)}</text>
  <text x="${pad}" y="${h - Math.round(pad * 0.7)}" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="600" font-size="${Math.round(subFont * 0.8)}" fill="#FFFFFF" fill-opacity="0.72">${escapeXml(spec.code)} • ${escapeXml(spec.formatLabel)} (${escapeXml(spec.dimensionsLabel)})</text>
</svg>`;
}
