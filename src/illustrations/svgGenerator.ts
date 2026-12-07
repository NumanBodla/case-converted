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
  const title = escapeXml(opts.title.slice(0, 44));
  const before = escapeXml((opts.beforeText || 'HELLO WORLD').slice(0, 22));
  const after = escapeXml((opts.afterText || 'hello world').slice(0, 22));
  const badge = escapeXml((opts.accentLabel || 'Case Converted').slice(0, 24));

  if (opts.kind === 'hero') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 280" width="480" height="280" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="bgHero" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#1E1B4B"/>
    </linearGradient>
    <linearGradient id="prism" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>
  </defs>
  <rect width="480" height="280" rx="18" fill="url(#bgHero)"/>
  <rect x="20" y="20" width="440" height="240" rx="12" fill="#111834" stroke="#334155" stroke-width="1.5"/>
  <circle cx="42" cy="38" r="5" fill="#F43F5E"/>
  <circle cx="58" cy="38" r="5" fill="#F59E0B"/>
  <circle cx="74" cy="38" r="5" fill="#10B981"/>
  <rect x="36" y="64" width="150" height="164" rx="10" fill="#0B1026" stroke="#334155"/>
  <text x="50" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#94A3B8">INPUT TEXT</text>
  <rect x="48" y="104" width="126" height="32" rx="6" fill="#1E293B"/>
  <text x="58" y="124" font-family="monospace" font-size="11" fill="#E2E8F0">${before}</text>
  <rect x="48" y="148" width="126" height="28" rx="6" fill="#4F46E5"/>
  <text x="64" y="166" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">${badge}</text>
  <path d="M196 146 H224" stroke="#38BDF8" stroke-width="3" stroke-dasharray="4 4"/>
  <circle cx="240" cy="146" r="24" fill="url(#prism)"/>
  <text x="227" y="152" font-family="system-ui,sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Aa</text>
  <path d="M268 146 H292" stroke="#10B981" stroke-width="3" stroke-dasharray="4 4"/>
  <rect x="298" y="64" width="146" height="164" rx="10" fill="#0B1026" stroke="#0EA5E9" stroke-width="1.5"/>
  <text x="312" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#38BDF8">CONVERTED</text>
  <rect x="310" y="104" width="122" height="32" rx="6" fill="#172042"/>
  <text x="318" y="124" font-family="monospace" font-size="11" fill="#34D399">${after}</text>
  <rect x="310" y="148" width="122" height="12" rx="4" fill="#1E293B"/>
  <rect x="310" y="168" width="96" height="12" rx="4" fill="#1E293B"/>
  <rect x="310" y="192" width="122" height="22" rx="6" fill="#10B981"/>
  <text x="342" y="207" font-family="system-ui,sans-serif" font-size="10" font-weight="800" fill="#052E16">0ms Client</text>
</svg>`;
  }

  if (opts.kind === 'blog') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="bgBlog" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B1026"/>
      <stop offset="55%" stop-color="#1E1B4B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <linearGradient id="accentBlog" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="50%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bgBlog)"/>
  <circle cx="1020" cy="120" r="180" fill="#4F46E5" fill-opacity="0.16"/>
  <circle cx="180" cy="520" r="200" fill="#0EA5E9" fill-opacity="0.14"/>
  <rect x="72" y="64" width="1056" height="502" rx="28" fill="#111834" stroke="#334155" stroke-width="2"/>
  <rect x="116" y="112" width="220" height="42" rx="21" fill="#172042" stroke="#4F46E5"/>
  <text x="142" y="139" font-family="system-ui,sans-serif" font-size="18" font-weight="700" fill="#38BDF8">CASE CONVERTED</text>
  <text x="116" y="236" font-family="system-ui,sans-serif" font-size="40" font-weight="800" fill="#F8FAFC">${title}</text>
  <rect x="116" y="286" width="420" height="10" rx="5" fill="url(#accentBlog)"/>
  <rect x="116" y="340" width="420" height="156" rx="16" fill="#0B1026" stroke="#334155"/>
  <text x="148" y="384" font-family="system-ui,sans-serif" font-size="18" font-weight="700" fill="#94A3B8">RAW INPUT</text>
  <text x="148" y="440" font-family="monospace" font-size="26" font-weight="700" fill="#E2E8F0">${before}</text>
  <circle cx="600" cy="418" r="42" fill="#4F46E5"/>
  <text x="577" y="428" font-family="system-ui,sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">Aa</text>
  <rect x="664" y="340" width="420" height="156" rx="16" fill="#0B1026" stroke="#10B981" stroke-width="2"/>
  <text x="696" y="384" font-family="system-ui,sans-serif" font-size="18" font-weight="700" fill="#34D399">CONVERTED OUTPUT</text>
  <text x="696" y="440" font-family="monospace" font-size="26" font-weight="700" fill="#F8FAFC">${after}</text>
</svg>`;
  }

  if (opts.kind === 'privacy') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}">
  <rect width="640" height="320" rx="16" fill="#0F172A"/>
  <rect x="28" y="28" width="584" height="264" rx="12" fill="#111834" stroke="#10B981" stroke-width="2"/>
  <path d="M320 68 L396 98 V162 C396 208 362 242 320 258 C278 242 244 208 244 162 V98 Z" fill="#064E3B" stroke="#10B981" stroke-width="3"/>
  <rect x="298" y="150" width="44" height="36" rx="6" fill="#10B981"/>
  <path d="M306 150 V136 A14 14 0 0 1 334 136 V150" fill="none" stroke="#34D399" stroke-width="4"/>
  <text x="56" y="106" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#38BDF8">100% Local Browser</text>
  <text x="56" y="132" font-family="system-ui,sans-serif" font-size="13" fill="#CBD5E1">Zero Server Uploads</text>
  <text x="434" y="106" font-family="system-ui,sans-serif" font-size="16" font-weight="700" fill="#34D399">Web Worker Ready</text>
  <text x="434" y="132" font-family="system-ui,sans-serif" font-size="13" fill="#CBD5E1">INP &lt; 50ms (50K+ chars)</text>
</svg>`;
  }

  if (opts.kind === 'steps') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}">
  <rect width="640" height="320" rx="16" fill="#0F172A"/>
  <path d="M130 140 H510" stroke="#38BDF8" stroke-width="3" stroke-dasharray="8 8"/>
  <circle cx="130" cy="140" r="44" fill="#4F46E5"/>
  <text x="122" y="150" font-family="system-ui,sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">1</text>
  <text x="72" y="218" font-family="system-ui,sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">Paste Input Text</text>
  <circle cx="320" cy="140" r="44" fill="#0EA5E9"/>
  <text x="312" y="150" font-family="system-ui,sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">2</text>
  <text x="262" y="218" font-family="system-ui,sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">Select Case Mode</text>
  <circle cx="510" cy="140" r="44" fill="#10B981"/>
  <text x="502" y="150" font-family="system-ui,sans-serif" font-size="26" font-weight="800" fill="#052E16">3</text>
  <text x="454" y="218" font-family="system-ui,sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">Copy or Export</text>
</svg>`;
  }

  if (opts.kind === 'usecases') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}">
  <rect width="640" height="320" rx="16" fill="#0F172A"/>
  <rect x="36" y="36" width="272" height="114" rx="12" fill="#172042" stroke="#4F46E5"/>
  <text x="58" y="84" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#38BDF8">Code &amp; APIs</text>
  <text x="58" y="114" font-family="monospace" font-size="14" fill="#CBD5E1">camelCase / snake_case</text>
  <rect x="332" y="36" width="272" height="114" rx="12" fill="#172042" stroke="#0EA5E9"/>
  <text x="354" y="84" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#38BDF8">Spreadsheets &amp; CRM</text>
  <text x="354" y="114" font-family="monospace" font-size="14" fill="#CBD5E1">=UPPER() / =PROPER()</text>
  <rect x="36" y="170" width="272" height="114" rx="12" fill="#172042" stroke="#10B981"/>
  <text x="58" y="218" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#34D399">Essays &amp; Publishing</text>
  <text x="58" y="248" font-family="monospace" font-size="14" fill="#CBD5E1">AP / MLA / Chicago</text>
  <rect x="332" y="170" width="272" height="114" rx="12" fill="#172042" stroke="#6366F1"/>
  <text x="354" y="218" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#A5B4FC">SEO &amp; Social Media</text>
  <text x="354" y="248" font-family="monospace" font-size="14" fill="#CBD5E1">kebab-slugs / Unicode</text>
</svg>`;
  }

  if (opts.kind === 'rules') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}">
  <rect width="640" height="320" rx="16" fill="#0F172A"/>
  <rect x="44" y="36" width="552" height="248" rx="14" fill="#111834" stroke="#334155"/>
  <text x="72" y="82" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Style &amp; Syntax Rules Matrix</text>
  <rect x="72" y="106" width="144" height="44" rx="8" fill="#1E293B"/>
  <text x="92" y="134" font-family="monospace" font-size="15" fill="#94A3B8">a / an / the</text>
  <rect x="234" y="106" width="160" height="44" rx="8" fill="#064E3B" stroke="#10B981"/>
  <text x="252" y="134" font-family="monospace" font-size="15" fill="#34D399">AP: With (4+)</text>
  <rect x="412" y="106" width="156" height="44" rx="8" fill="#1E1B4B" stroke="#6366F1"/>
  <text x="428" y="134" font-family="monospace" font-size="15" fill="#A5B4FC">MLA: with</text>
  <rect x="72" y="172" width="496" height="82" rx="10" fill="#0B1026" stroke="#334155"/>
  <text x="94" y="206" font-family="monospace" font-size="16" fill="#38BDF8">${before} -&gt; ${after}</text>
  <text x="94" y="234" font-family="system-ui,sans-serif" font-size="13" fill="#94A3B8">Verified Unicode SpecialCasing + Stylebook Logic</text>
</svg>`;
  }

  if (opts.kind === 'faq') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}">
  <rect width="640" height="320" rx="16" fill="#0F172A"/>
  <rect x="44" y="42" width="330" height="106" rx="18" fill="#1E1B4B" stroke="#6366F1" stroke-width="2"/>
  <text x="72" y="92" font-family="system-ui,sans-serif" font-size="22" font-weight="800" fill="#F8FAFC">? Question-Mirroring H2</text>
  <text x="72" y="124" font-family="system-ui,sans-serif" font-size="14" fill="#94A3B8">FAQPage JSON-LD + People Also Ask</text>
  <rect x="266" y="172" width="330" height="106" rx="18" fill="#064E3B" stroke="#10B981" stroke-width="2"/>
  <text x="294" y="222" font-family="system-ui,sans-serif" font-size="22" font-weight="800" fill="#34D399">Aa Instant Answer</text>
  <text x="294" y="254" font-family="system-ui,sans-serif" font-size="14" fill="#D1FAE5">40-60 Word GEO Citation Capsule</text>
</svg>`;
  }

  if (opts.kind === 'ecosystem') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}">
  <rect width="640" height="320" rx="16" fill="#0F172A"/>
  <line x1="320" y1="160" x2="120" y2="76" stroke="#4F46E5" stroke-width="3"/>
  <line x1="320" y1="160" x2="520" y2="76" stroke="#0EA5E9" stroke-width="3"/>
  <line x1="320" y1="160" x2="120" y2="244" stroke="#10B981" stroke-width="3"/>
  <line x1="320" y1="160" x2="520" y2="244" stroke="#6366F1" stroke-width="3"/>
  <rect x="220" y="122" width="200" height="76" rx="16" fill="#4F46E5"/>
  <text x="246" y="166" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#FFFFFF">Case Converted</text>
  <rect x="44" y="44" width="152" height="58" rx="10" fill="#172042" stroke="#4F46E5"/>
  <text x="68" y="78" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#E2E8F0">Core Tools</text>
  <rect x="444" y="44" width="152" height="58" rx="10" fill="#172042" stroke="#0EA5E9"/>
  <text x="470" y="78" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#E2E8F0">Dev Cases</text>
  <rect x="44" y="218" width="152" height="58" rx="10" fill="#172042" stroke="#10B981"/>
  <text x="64" y="252" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#E2E8F0">Excel &amp; Word</text>
  <rect x="444" y="218" width="152" height="58" rx="10" fill="#172042" stroke="#6366F1"/>
  <text x="478" y="252" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#E2E8F0">22+ Guides</text>
</svg>`;
  }

  // Default: 'flow'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320" role="img" aria-label="${title}">
  <rect width="640" height="320" rx="16" fill="#0F172A"/>
  <rect x="36" y="60" width="230" height="200" rx="14" fill="#111834" stroke="#334155" stroke-width="2"/>
  <text x="58" y="98" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">BEFORE</text>
  <rect x="58" y="122" width="186" height="54" rx="8" fill="#1E293B"/>
  <text x="72" y="155" font-family="monospace" font-size="15" fill="#F8FAFC">${before}</text>
  <circle cx="320" cy="160" r="28" fill="#4F46E5"/>
  <path d="M308 160 H332 M324 152 L332 160 L324 168" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="374" y="60" width="230" height="200" rx="14" fill="#111834" stroke="#10B981" stroke-width="2"/>
  <text x="396" y="98" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#34D399">AFTER (${badge})</text>
  <rect x="396" y="122" width="186" height="54" rx="8" fill="#064E3B"/>
  <text x="410" y="155" font-family="monospace" font-size="15" fill="#ECFDF5">${after}</text>
</svg>`;
}
