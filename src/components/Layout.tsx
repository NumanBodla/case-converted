import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

export interface LayoutProps {
  currentPath: string;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentPath, children }) => {
  const [theme, setTheme] = useState<'auto' | 'light' | 'dark'>('auto');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('cc_theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }
  }, []);

  const cycleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.localStorage.setItem('cc_theme', next);
  };

  const navItems = [
    { label: 'Converter', href: '/' },
    { label: 'Core Tools', href: '/lowercase-converter/' },
    { label: 'Dev Cases', href: '/camel-case-converter/' },
    { label: 'Guides', href: '/guides/excel-case-converter/' },
    { label: 'Blog', href: '/blog/' },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <BrandLogo />

          <nav className="header-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={currentPath === item.href ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={cycleTheme}
              aria-label={`Switch color theme (current: ${theme})`}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={currentPath === item.href ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer pattern-graph-bg">
        <div className="container">
          <div className="footer-grid">
            <div>
              <BrandLogo />
              <p className="hero-summary" style={{ marginTop: '0.65rem' }}>
                Case Converted is a 100% client-side online text case converter and developer
                typography suite. Zero server uploads.
              </p>
              <p style={{ marginTop: '0.65rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Contact:{' '}
                <a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a>
              </p>
            </div>

            <div>
              <p className="footer-col-title">Core Case Tools</p>
              <ul className="footer-links">
                <li><a href="/lowercase-converter/">Lowercase Converter</a></li>
                <li><a href="/uppercase-converter/">Uppercase Converter</a></li>
                <li><a href="/all-caps-converter/">All Caps Converter</a></li>
                <li><a href="/title-case-converter/">Title Case Converter</a></li>
                <li><a href="/sentence-case-converter/">Sentence Case Converter</a></li>
                <li><a href="/capitalized-case-converter/">Proper Case Converter</a></li>
                <li><a href="/toggle-case-converter/">Toggle Case Converter</a></li>
                <li><a href="/alternating-case-converter/">Alternating Case</a></li>
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Dev, Clean &amp; Unicode</p>
              <ul className="footer-links">
                <li><a href="/camel-case-converter/">camelCase Converter</a></li>
                <li><a href="/pascal-case-converter/">PascalCase Converter</a></li>
                <li><a href="/snake-case-converter/">snake_case Converter</a></li>
                <li><a href="/screaming-snake-case-converter/">SCREAMING_SNAKE_CASE</a></li>
                <li><a href="/kebab-case-converter/">kebab-case Converter</a></li>
                <li><a href="/remove-text-formatting/">Remove Formatting</a></li>
                <li><a href="/binary-code-translator/">Binary Translator</a></li>
                <li><a href="/invisible-text-generator/">Invisible Character</a></li>
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Platform Guides</p>
              <ul className="footer-links">
                <li><a href="/guides/excel-case-converter/">Excel Case Guide</a></li>
                <li><a href="/guides/microsoft-word-case-converter/">MS Word Case Guide</a></li>
                <li><a href="/guides/programming-case-conversion/">Programming Case Guide</a></li>
                <li><a href="/guides/title-capitalization-rules/">Title Capitalization Rules</a></li>
                <li><a href="/guides/resume-capitalization-rules/">Resume Capitalization Rules</a></li>
                <li><a href="/blog/">All 22+ Blog Guides</a></li>
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Resources &amp; Contact</p>
              <ul className="footer-links">
                <li><a href="/sitemap/">HTML Sitemap</a></li>
                <li><a href="/sitemap.xml">XML Sitemap Index</a></li>
                <li><a href="/write-for-us/">Write for Us</a></li>
                <li><a href="/about/">Editorial Standards</a></li>
                <li><a href="/llms.txt">llms.txt AI Spec</a></li>
                <li><a href="mailto:mnumanbodla786@gmail.com">mnumanbodla786@gmail.com</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Case Converted — Text Letter-Casing Software Utility.</span>
            <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <a href="/sitemap/">Sitemap</a>
              <span aria-hidden="true">•</span>
              <a href="/write-for-us/">Write for Us</a>
              <span aria-hidden="true">•</span>
              <span>Made with ❤️ by Numan</span>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
