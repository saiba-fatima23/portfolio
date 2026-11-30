export function createProjectBannerSvg(
  title: string,
  category: string,
  primaryHex = '#A78BFA',
  secondaryHex = '#60A5FA',
  seed = 1
): string {
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeCat = category.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const offset = (seed * 37) % 120;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" fill="none">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="960" y2="540" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#090B20"/>
        <stop offset="52%" stop-color="#191036"/>
        <stop offset="100%" stop-color="#0B1938"/>
      </linearGradient>
      <radialGradient id="glow1" cx="72%" cy="34%" r="48%">
        <stop offset="0%" stop-color="${primaryHex}" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="${primaryHex}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glow2" cx="24%" cy="76%" r="45%">
        <stop offset="0%" stop-color="${secondaryHex}" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="${secondaryHex}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${primaryHex}"/>
        <stop offset="100%" stop-color="${secondaryHex}"/>
      </linearGradient>
    </defs>
    <rect width="960" height="540" fill="url(#bg)"/>
    <rect width="960" height="540" fill="url(#glow1)"/>
    <rect width="960" height="540" fill="url(#glow2)"/>
    <g stroke="${primaryHex}" stroke-opacity="0.11" stroke-width="1">
      <line x1="0" y1="90" x2="960" y2="90"/>
      <line x1="0" y1="180" x2="960" y2="180"/>
      <line x1="0" y1="270" x2="960" y2="270"/>
      <line x1="0" y1="360" x2="960" y2="360"/>
      <line x1="0" y1="450" x2="960" y2="450"/>
      <line x1="160" y1="0" x2="160" y2="540"/>
      <line x1="320" y1="0" x2="320" y2="540"/>
      <line x1="480" y1="0" x2="480" y2="540"/>
      <line x1="640" y1="0" x2="640" y2="540"/>
      <line x1="800" y1="0" x2="800" y2="540"/>
    </g>
    <g transform="translate(${540 + (offset % 40)}, 95)">
      <circle cx="150" cy="150" r="126" stroke="url(#accent)" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="6 6"/>
      <circle cx="150" cy="150" r="88" stroke="${secondaryHex}" stroke-opacity="0.55" stroke-width="1.8"/>
      <polygon points="150,74 218,188 82,188" stroke="${primaryHex}" stroke-width="2" fill="${primaryHex}" fill-opacity="0.09"/>
      <circle cx="150" cy="74" r="6" fill="#E7E4F4"/>
      <circle cx="218" cy="188" r="6" fill="${secondaryHex}"/>
      <circle cx="82" cy="188" r="6" fill="${primaryHex}"/>
      <circle cx="150" cy="150" r="18" fill="url(#accent)" fill-opacity="0.85"/>
    </g>
    <rect x="64" y="64" width="440" height="412" rx="22" fill="#0E122E" fill-opacity="0.76" stroke="${primaryHex}" stroke-opacity="0.35" stroke-width="1.5"/>
    <rect x="92" y="98" width="164" height="30" rx="15" fill="${primaryHex}" fill-opacity="0.18" stroke="${primaryHex}" stroke-opacity="0.5"/>
    <text x="112" y="118" fill="#E7E4F4" font-family="monospace" font-size="13" font-weight="600">${safeCat.toUpperCase()}</text>
    <text x="92" y="182" fill="#E7E4F4" font-family="sans-serif" font-size="30" font-weight="700">${safeTitle.slice(0, 26)}</text>
    <text x="92" y="220" fill="#A78BFA" font-family="monospace" font-size="14">NEBULA // MISSION ARCHITECTURE TELEMETRY</text>
    <g transform="translate(92, 258)">
      <rect width="380" height="10" rx="5" fill="#1F244D"/>
      <rect width="${240 + (offset % 110)}" height="10" rx="5" fill="url(#accent)"/>
      <rect y="32" width="380" height="10" rx="5" fill="#1F244D"/>
      <rect y="32" width="${190 + ((offset * 2) % 140)}" height="10" rx="5" fill="${secondaryHex}" fill-opacity="0.8"/>
      <rect y="64" width="380" height="10" rx="5" fill="#1F244D"/>
      <rect y="64" width="${260 + (offset % 90)}" height="10" rx="5" fill="${primaryHex}" fill-opacity="0.75"/>
    </g>
    <g transform="translate(92, 382)" font-family="monospace" font-size="12" fill="#9CA3AF">
      <text x="0" y="16">SYS.INTEGRITY: VERIFIED</text>
      <text x="210" y="16" fill="#60A5FA">NODE_ID: 0x0${seed}F9</text>
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function createCertificateSvg(title: string, issuer: string, date: string, code: string): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620" fill="none">
    <defs>
      <linearGradient id="cbg" x1="0" y1="0" x2="900" y2="620" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#0B0E29"/>
        <stop offset="100%" stop-color="#1E113A"/>
      </linearGradient>
      <linearGradient id="trim" x1="0" y1="0" x2="900" y2="620" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#A78BFA"/>
        <stop offset="50%" stop-color="#60A5FA"/>
        <stop offset="100%" stop-color="#E7E4F4"/>
      </linearGradient>
    </defs>
    <rect width="900" height="620" rx="24" fill="url(#cbg)"/>
    <rect x="24" y="24" width="852" height="572" rx="18" stroke="url(#trim)" stroke-width="2" stroke-opacity="0.65"/>
    <rect x="40" y="40" width="820" height="540" rx="12" stroke="#A78BFA" stroke-width="1" stroke-opacity="0.25" stroke-dasharray="6 6"/>
    <circle cx="450" cy="122" r="36" fill="#A78BFA" fill-opacity="0.15" stroke="url(#trim)" stroke-width="2"/>
    <polygon points="450,98 457,114 474,116 461,128 465,145 450,136 435,145 439,128 426,116 443,114" fill="#E7E4F4"/>
    <text x="450" y="198" text-anchor="middle" fill="#A78BFA" font-family="monospace" font-size="14" letter-spacing="4">VERIFIED CREDENTIAL ARCHIVE</text>
    <text x="450" y="268" text-anchor="middle" fill="#E7E4F4" font-family="sans-serif" font-size="32" font-weight="700">${esc(title)}</text>
    <text x="450" y="324" text-anchor="middle" fill="#93C5FD" font-family="sans-serif" font-size="20">Issued by ${esc(issuer)}</text>
    <line x1="250" y1="380" x2="650" y2="380" stroke="#A78BFA" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="260" y="445" fill="#9CA3AF" font-family="monospace" font-size="14">ISSUED: ${esc(date)}</text>
    <text x="640" y="445" text-anchor="end" fill="#A78BFA" font-family="monospace" font-size="14">ID: ${esc(code)}</text>
    <text x="450" y="530" text-anchor="middle" fill="#6B7280" font-family="monospace" font-size="12">NEBULA CRYPTOGRAPHICALLY INDEXED PORTFOLIO RECORD</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
