import { useState } from 'react';
import { Menu, X, Languages } from 'lucide-react';

export default function Header({ lang, onToggleLang, t, onOpenEnroll }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: t.nav.home, href: '#home', active: true },
    { label: t.nav.courses, href: '#courses' },
    { label: t.nav.admissions, href: '#admissions' },
    { label: t.nav.testimonial, href: '#testimonial' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand-logo" aria-label={t.brand}>
          <img src="/assets/figma/fc0c1.svg" alt="" width={62} height={34} />
          <span className="brand-wordmark" style={{ fontSize: 32 }}>
            {t.brand}
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${item.active ? 'nav-link--active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-cta" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            className="btn-pill btn-pill--outline"
            style={{ height: 46, padding: '0 18px', fontSize: 14, gap: 8 }}
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch to Amharic' : 'Switch to English'}
          >
            <Languages size={17} />
            <span>{t.nav.langSwitch}</span>
          </button>

          <button
            type="button"
            className="btn-pill"
            style={{ height: 50, padding: '0 24px' }}
            onClick={() => onOpenEnroll(t.admissions.plans[1].name)}
          >
            {t.nav.getStarted}
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            padding: '16px 24px 24px',
            borderTop: '1px solid #ebebeb',
            background: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${item.active ? 'nav-link--active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="btn-pill btn-pill--outline"
            onClick={() => {
              onToggleLang();
              setMobileOpen(false);
            }}
          >
            <Languages size={18} />
            <span>{t.nav.langSwitch}</span>
          </button>
          <button
            type="button"
            className="btn-pill"
            onClick={() => {
              setMobileOpen(false);
              onOpenEnroll(t.admissions.plans[1].name);
            }}
          >
            {t.nav.getStarted}
          </button>
        </div>
      )}
    </header>
  );
}
