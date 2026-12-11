export type IllustrationKind =
  | 'hero'
  | 'flow'
  | 'steps'
  | 'usecases'
  | 'rules'
  | 'privacy'
  | 'faq'
  | 'ecosystem'
  | 'blog';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildIllustrationSvg(opts: {
  kind: IllustrationKind;
  title: string;
  beforeText?: string;
  afterText?: string;
  accentLabel?: string;
}): string {
  const title = escapeXml(opts.title.slice(0, 40));
  const before = escapeXml((opts.beforeText || 'HELLO WORLD').slice(0, 18));
  const after = escapeXml((opts.afterText || 'Hello World').slice(0, 18));
  const badge = escapeXml((opts.accentLabel || 'Case Converted').slice(0, 18));

  if (opts.kind === 'hero') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 280" width="480" height="280" role="img" aria-label="${title}" fill="none">
  <defs>
    <linearGradient id="vGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#0D9488"/>
    </linearGradient>
    <linearGradient id="cGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#7C3AED"/>
    </linearGradient>
  </defs>
  <circle cx="115" cy="140" r="95" fill="#7C3AED" fill-opacity="0.10"/>
  <circle cx="365" cy="140" r="95" fill="#0D9488" fill-opacity="0.10"/>

  <!-- Left Input Card -->
  <rect x="12" y="24" width="188" height="232" rx="20" fill="#FFFFFF" fill-opacity="0.95" stroke="#DDD6FE" stroke-width="2.5"/>
  <circle cx="36" cy="48" r="5" fill="#F97316"/>
  <circle cx="52" cy="48" r="5" fill="#F59E0B"/>
  <circle cx="68" cy="48" r="5" fill="#10B981"/>
  <text x="30" y="84" font-family="system-ui,sans-serif" font-size="13.5" font-weight="800" fill="#6E678A" letter-spacing="0.6">INPUT TEXT</text>
  <rect x="28" y="98" width="156" height="56" rx="12" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.5"/>
  <text x="40" y="132" font-family="monospace" font-size="14" font-weight="700" fill="#1E1B2E">${before}</text>
  <rect x="28" y="170" width="156" height="36" rx="10" fill="url(#vGrad)"/>
  <text x="44" y="193" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">${badge}</text>
  <text x="30" y="232" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#7C3AED">100% Client-Side</text>

  <!-- Center Aa Transform Node -->
  <path d="M204 140 H276" stroke="url(#cGrad)" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
  <circle cx="240" cy="140" r="32" fill="#7C3AED" fill-opacity="0.18"/>
  <circle cx="240" cy="140" r="24" fill="url(#vGrad)"/>
  <text x="223" y="148" font-family="system-ui,sans-serif" font-size="20" font-weight="800" fill="#FFFFFF">Aa</text>

  <!-- Right Output Card -->
  <rect x="280" y="24" width="188" height="232" rx="20" fill="#FFFFFF" fill-opacity="0.96" stroke="#5EEAD4" stroke-width="2.5"/>
  <rect x="296" y="40" width="132" height="24" rx="12" fill="#CCFBF1"/>
  <text x="310" y="56" font-family="system-ui,sans-serif" font-size="11.5" font-weight="800" fill="#0F766E">0ms INSTANT</text>
  <text x="298" y="88" font-family="system-ui,sans-serif" font-size="13.5" font-weight="800" fill="#0D9488" letter-spacing="0.6">CONVERTED</text>
  <rect x="296" y="102" width="156" height="56" rx="12" fill="#F0FDFA" stroke="#5EEAD4" stroke-width="1.5"/>
  <text x="308" y="135" font-family="monospace" font-size="14" font-weight="700" fill="#134E4A">${after}</text>
  <rect x="296" y="174" width="156" height="36" rx="10" fill="#10B981"/>
  <text x="334" y="197" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">Copy Output</text>
  <text x="298" y="232" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#0D9488">UTF-8 &amp; Export</text>
</svg>`;
  }

  if (opts.kind === 'blog') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${title}" fill="none">
  <defs>
    <linearGradient id="blogGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="50%" stop-color="#0D9488"/>
      <stop offset="100%" stop-color="#F97316"/>
    </linearGradient>
    <pattern id="bGrid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#7C3AED" stroke-opacity="0.10" stroke-width="1"/>
    </pattern>
  </defs>
  <rect x="24" y="24" width="1152" height="582" rx="32" fill="#FAF9F7" fill-opacity="0.94" stroke="#DDD6FE" stroke-width="2.5"/>
  <rect x="24" y="24" width="1152" height="582" rx="32" fill="url(#bGrid)"/>
  <circle cx="1040" cy="120" r="140" fill="#0D9488" fill-opacity="0.10"/>
  <circle cx="160" cy="500" r="150" fill="#7C3AED" fill-opacity="0.10"/>
  <rect x="88" y="78" width="248" height="46" rx="23" fill="#F5F3FF" stroke="#7C3AED" stroke-width="2"/>
  <text x="118" y="108" font-family="system-ui,sans-serif" font-size="19" font-weight="800" fill="#6D28D9">CASE CONVERTED</text>
  <text x="88" y="204" font-family="system-ui,sans-serif" font-size="42" font-weight="800" fill="#1E1B2E">${title}</text>
  <rect x="88" y="242" width="460" height="9" rx="4.5" fill="url(#blogGrad)"/>

  <rect x="88" y="302" width="440" height="226" rx="24" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="2.5"/>
  <text x="124" y="354" font-family="system-ui,sans-serif" font-size="18" font-weight="800" letter-spacing="1" fill="#6E678A">ORIGINAL INPUT</text>
  <rect x="124" y="382" width="368" height="98" rx="16" fill="#F5F3FF"/>
  <text x="150" y="442" font-family="monospace" font-size="28" font-weight="700" fill="#1E1B2E">${before}</text>

  <path d="M536 416 H664" stroke="url(#blogGrad)" stroke-width="5" stroke-dasharray="8 8"/>
  <circle cx="600" cy="416" r="48" fill="#7C3AED" fill-opacity="0.16"/>
  <circle cx="600" cy="416" r="36" fill="url(#blogGrad)"/>
  <text x="575" y="428" font-family="system-ui,sans-serif" font-size="30" font-weight="800" fill="#FFFFFF">Aa</text>

  <rect x="672" y="302" width="440" height="226" rx="24" fill="#FFFFFF" stroke="#5EEAD4" stroke-width="2.5"/>
  <text x="708" y="354" font-family="system-ui,sans-serif" font-size="18" font-weight="800" letter-spacing="1" fill="#0D9488">CONVERTED OUTPUT</text>
  <rect x="708" y="382" width="368" height="98" rx="16" fill="#F0FDFA"/>
  <text x="734" y="442" font-family="monospace" font-size="28" font-weight="700" fill="#134E4A">${after}</text>
</svg>`;
  }

  if (opts.kind === 'privacy') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}" fill="none">
  <circle cx="320" cy="160" r="120" fill="#0D9488" fill-opacity="0.10"/>
  <path d="M320 42 L410 78 V156 C410 216 370 258 320 276 C270 258 230 216 230 156 V78 Z" fill="#F0FDFA" stroke="#0D9488" stroke-width="4"/>
  <rect x="292" y="146" width="56" height="44" rx="10" fill="#0D9488"/>
  <path d="M304 146 V128 A16 16 0 0 1 336 128 V146" stroke="#10B981" stroke-width="5" stroke-linecap="round"/>
  <rect x="18" y="54" width="198" height="84" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="#DDD6FE" stroke-width="2"/>
  <text x="36" y="90" font-family="system-ui,sans-serif" font-size="16" font-weight="800" fill="#7C3AED">100% Client-Side</text>
  <text x="36" y="116" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#4C4666">Zero Server Uploads</text>
  <rect x="424" y="54" width="198" height="84" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="#99F6E4" stroke-width="2"/>
  <text x="442" y="90" font-family="system-ui,sans-serif" font-size="16" font-weight="800" fill="#0D9488">Web Worker Ready</text>
  <text x="442" y="116" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#4C4666">INP &lt; 50ms (50K+)</text>
  <rect x="18" y="182" width="198" height="84" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="#FED7AA" stroke-width="2"/>
  <text x="36" y="218" font-family="system-ui,sans-serif" font-size="16" font-weight="800" fill="#EA580C">Strict CSP Headers</text>
  <text x="36" y="244" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#4C4666">UTF-8 Safe Engine</text>
  <rect x="424" y="182" width="198" height="84" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="#A7F3D0" stroke-width="2"/>
  <text x="442" y="218" font-family="system-ui,sans-serif" font-size="16" font-weight="800" fill="#059669">Zero Text Logging</text>
  <text x="442" y="244" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#4C4666">Private Clipboard</text>
</svg>`;
  }

  if (opts.kind === 'steps') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}" fill="none">
  <defs>
    <linearGradient id="sLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="50%" stop-color="#0D9488"/>
      <stop offset="100%" stop-color="#F97316"/>
    </linearGradient>
  </defs>
  <path d="M120 116 H520" stroke="url(#sLine)" stroke-width="5" stroke-dasharray="8 8"/>
  <rect x="20" y="36" width="190" height="248" rx="20" fill="#FFFFFF" fill-opacity="0.96" stroke="#DDD6FE" stroke-width="2.5"/>
  <circle cx="115" cy="116" r="40" fill="#7C3AED"/>
  <text x="104" y="128" font-family="system-ui,sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">1</text>
  <text x="44" y="198" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#1E1B2E">Paste Text</text>
  <text x="44" y="226" font-family="system-ui,sans-serif" font-size="14.5" font-weight="600" fill="#6E678A">Type or .TXT file</text>

  <rect x="225" y="36" width="190" height="248" rx="20" fill="#FFFFFF" fill-opacity="0.96" stroke="#99F6E4" stroke-width="2.5"/>
  <circle cx="320" cy="116" r="40" fill="#0D9488"/>
  <text x="309" y="128" font-family="system-ui,sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">2</text>
  <text x="250" y="198" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#1E1B2E">Pick Mode</text>
  <text x="250" y="226" font-family="system-ui,sans-serif" font-size="14.5" font-weight="600" fill="#6E678A">Instant live output</text>

  <rect x="430" y="36" width="190" height="248" rx="20" fill="#FFFFFF" fill-opacity="0.96" stroke="#FED7AA" stroke-width="2.5"/>
  <circle cx="525" cy="116" r="40" fill="#F97316"/>
  <text x="514" y="128" font-family="system-ui,sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">3</text>
  <text x="454" y="198" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#1E1B2E">Copy / Share</text>
  <text x="454" y="226" font-family="system-ui,sans-serif" font-size="14.5" font-weight="600" fill="#6E678A">Copy or .TXT export</text>
</svg>`;
  }

  if (opts.kind === 'usecases') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}" fill="none">
  <rect x="20" y="22" width="288" height="128" rx="18" fill="#FFFFFF" fill-opacity="0.96" stroke="#DDD6FE" stroke-width="2.5"/>
  <rect x="40" y="42" width="44" height="44" rx="12" fill="#7C3AED"/>
  <text x="48" y="71" font-family="monospace" font-size="17" font-weight="800" fill="#FFF">&lt;/&gt;</text>
  <text x="98" y="68" font-family="system-ui,sans-serif" font-size="19" font-weight="800" fill="#1E1B2E">Code &amp; APIs</text>
  <text x="40" y="122" font-family="monospace" font-size="15.5" font-weight="700" fill="#6D28D9">camelCase • snake_case</text>

  <rect x="332" y="22" width="288" height="128" rx="18" fill="#FFFFFF" fill-opacity="0.96" stroke="#99F6E4" stroke-width="2.5"/>
  <rect x="352" y="42" width="44" height="44" rx="12" fill="#0D9488"/>
  <text x="364" y="71" font-family="monospace" font-size="17" font-weight="800" fill="#FFF">fx</text>
  <text x="410" y="68" font-family="system-ui,sans-serif" font-size="19" font-weight="800" fill="#1E1B2E">Excel &amp; CRM</text>
  <text x="352" y="122" font-family="monospace" font-size="15.5" font-weight="700" fill="#0F766E">=UPPER() • =PROPER()</text>

  <rect x="20" y="170" width="288" height="128" rx="18" fill="#FFFFFF" fill-opacity="0.96" stroke="#A7F3D0" stroke-width="2.5"/>
  <rect x="40" y="190" width="44" height="44" rx="12" fill="#10B981"/>
  <text x="50" y="219" font-family="system-ui,sans-serif" font-size="17" font-weight="800" fill="#FFF">Aa</text>
  <text x="98" y="216" font-family="system-ui,sans-serif" font-size="19" font-weight="800" fill="#1E1B2E">Essays &amp; Docs</text>
  <text x="40" y="270" font-family="monospace" font-size="15.5" font-weight="700" fill="#059669">AP • MLA • Chicago</text>

  <rect x="332" y="170" width="288" height="128" rx="18" fill="#FFFFFF" fill-opacity="0.96" stroke="#FED7AA" stroke-width="2.5"/>
  <rect x="352" y="190" width="44" height="44" rx="12" fill="#F97316"/>
  <text x="367" y="219" font-family="system-ui,sans-serif" font-size="17" font-weight="800" fill="#FFF">#</text>
  <text x="410" y="216" font-family="system-ui,sans-serif" font-size="19" font-weight="800" fill="#1E1B2E">SEO &amp; Social</text>
  <text x="352" y="270" font-family="monospace" font-size="15.5" font-weight="700" fill="#EA580C">kebab-slugs • Unicode</text>
</svg>`;
  }

  if (opts.kind === 'rules') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}" fill="none">
  <rect x="24" y="24" width="592" height="272" rx="20" fill="#FFFFFF" fill-opacity="0.96" stroke="#DDD6FE" stroke-width="2.5"/>
  <text x="54" y="70" font-family="system-ui,sans-serif" font-size="21" font-weight="800" fill="#1E1B2E">Style &amp; Syntax Rules Matrix</text>
  <rect x="54" y="96" width="160" height="54" rx="12" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.5"/>
  <text x="76" y="129" font-family="monospace" font-size="16" font-weight="700" fill="#4C4666">a / an / the</text>
  <rect x="234" y="96" width="174" height="54" rx="12" fill="#F0FDFA" stroke="#5EEAD4" stroke-width="1.5"/>
  <text x="252" y="129" font-family="monospace" font-size="16" font-weight="700" fill="#0F766E">AP: With (4+)</text>
  <rect x="428" y="96" width="158" height="54" rx="12" fill="#FFF7ED" stroke="#FED7AA" stroke-width="1.5"/>
  <text x="454" y="129" font-family="monospace" font-size="16" font-weight="700" fill="#C2410C">MLA: with</text>
  <rect x="54" y="172" width="532" height="96" rx="14" fill="#FAF9F7" stroke="#E6E1F5" stroke-width="1.5"/>
  <text x="78" y="212" font-family="monospace" font-size="18" font-weight="700" fill="#7C3AED">${before} -&gt; ${after}</text>
  <text x="78" y="246" font-family="system-ui,sans-serif" font-size="15" font-weight="600" fill="#6E678A">Unicode SpecialCasing + Smart Preserve Logic</text>
</svg>`;
  }

  if (opts.kind === 'faq') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}" fill="none">
  <rect x="28" y="28" width="404" height="118" rx="22" fill="#FFFFFF" fill-opacity="0.96" stroke="#7C3AED" stroke-width="2.5"/>
  <text x="60" y="82" font-family="system-ui,sans-serif" font-size="24" font-weight="800" fill="#1E1B2E">? Question-Mirroring H2</text>
  <text x="60" y="118" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#6E678A">FAQPage JSON-LD + People Also Ask</text>
  <rect x="208" y="172" width="404" height="118" rx="22" fill="#F0FDFA" fill-opacity="0.98" stroke="#0D9488" stroke-width="2.5"/>
  <text x="240" y="226" font-family="system-ui,sans-serif" font-size="24" font-weight="800" fill="#0F766E">Aa Instant Answer</text>
  <text x="240" y="262" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#134E4A">40-60 Word GEO Citation Capsule</text>
</svg>`;
  }

  if (opts.kind === 'ecosystem') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}" fill="none">
  <line x1="320" y1="160" x2="122" y2="74" stroke="#7C3AED" stroke-width="3" stroke-dasharray="6 4"/>
  <line x1="320" y1="160" x2="518" y2="74" stroke="#0D9488" stroke-width="3" stroke-dasharray="6 4"/>
  <line x1="320" y1="160" x2="122" y2="246" stroke="#10B981" stroke-width="3" stroke-dasharray="6 4"/>
  <line x1="320" y1="160" x2="518" y2="246" stroke="#F97316" stroke-width="3" stroke-dasharray="6 4"/>
  <rect x="208" y="116" width="224" height="88" rx="20" fill="#7C3AED"/>
  <text x="242" y="168" font-family="system-ui,sans-serif" font-size="21" font-weight="800" fill="#FFFFFF">Case Converted</text>
  <rect x="28" y="34" width="184" height="72" rx="14" fill="#FFFFFF" fill-opacity="0.96" stroke="#7C3AED" stroke-width="2.5"/>
  <text x="68" y="77" font-family="system-ui,sans-serif" font-size="17" font-weight="800" fill="#1E1B2E">Core Tools</text>
  <rect x="428" y="34" width="184" height="72" rx="14" fill="#FFFFFF" fill-opacity="0.96" stroke="#0D9488" stroke-width="2.5"/>
  <text x="472" y="77" font-family="system-ui,sans-serif" font-size="17" font-weight="800" fill="#1E1B2E">Dev Cases</text>
  <rect x="28" y="214" width="184" height="72" rx="14" fill="#FFFFFF" fill-opacity="0.96" stroke="#10B981" stroke-width="2.5"/>
  <text x="56" y="257" font-family="system-ui,sans-serif" font-size="17" font-weight="800" fill="#1E1B2E">Excel &amp; Word</text>
  <rect x="428" y="214" width="184" height="72" rx="14" fill="#FFFFFF" fill-opacity="0.96" stroke="#F97316" stroke-width="2.5"/>
  <text x="470" y="257" font-family="system-ui,sans-serif" font-size="17" font-weight="800" fill="#1E1B2E">22+ Guides</text>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}" fill="none">
  <defs>
    <linearGradient id="fLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#0D9488"/>
    </linearGradient>
  </defs>
  <rect x="16" y="38" width="254" height="244" rx="20" fill="#FFFFFF" fill-opacity="0.96" stroke="#DDD6FE" stroke-width="2.5"/>
  <text x="40" y="82" font-family="system-ui,sans-serif" font-size="14.5" font-weight="800" letter-spacing="0.8" fill="#6E678A">ORIGINAL INPUT</text>
  <rect x="40" y="106" width="206" height="78" rx="14" fill="#F5F3FF"/>
  <text x="56" y="152" font-family="monospace" font-size="17" font-weight="700" fill="#1E1B2E">${before}</text>
  <text x="40" y="228" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#6E678A">Unformatted text</text>

  <path d="M276 160 H364" stroke="url(#fLine)" stroke-width="4" stroke-dasharray="6 5"/>
  <circle cx="320" cy="160" r="30" fill="url(#fLine)"/>
  <path d="M306 160 H334 M325 150 L334 160 L325 170" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round"/>

  <rect x="370" y="38" width="254" height="244" rx="20" fill="#FFFFFF" fill-opacity="0.96" stroke="#5EEAD4" stroke-width="2.5"/>
  <text x="394" y="82" font-family="system-ui,sans-serif" font-size="14.5" font-weight="800" letter-spacing="0.8" fill="#0D9488">AFTER (${badge})</text>
  <rect x="394" y="106" width="206" height="78" rx="14" fill="#F0FDFA"/>
  <text x="410" y="152" font-family="monospace" font-size="17" font-weight="700" fill="#134E4A">${after}</text>
  <text x="394" y="228" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#0F766E">Ready to copy &amp; export</text>
</svg>`;
}
