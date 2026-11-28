export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid" style={{ gridTemplateColumns: '1.6fr 1fr 1fr' }}>
          <div>
            <a href="#home" className="brand-logo" style={{ marginBottom: 14 }}>
              <img
                src="/assets/figma/fc0c1.svg"
                alt=""
                width={52}
                height={29}
              />
              <span className="brand-wordmark" style={{ fontSize: 28 }}>
                {t.brand}
              </span>
            </a>
            <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: 15, maxWidth: 360 }}>
              {t.footer.tagline}
            </p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.tracksTitle}</h4>
            <ul>
              {t.courses.map((c) => (
                <li key={c.id}>
                  <a href="#courses">{c.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.academyTitle}</h4>
            <ul>
              <li><a href="#home">{t.nav.home}</a></li>
              <li><a href="#admissions">{t.nav.admissions}</a></li>
              <li><a href="#testimonial">{t.nav.testimonial}</a></li>
              <li><a href="#contact">{t.nav.contact}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </span>
          <span>{t.footer.badges}</span>
        </div>
      </div>
    </footer>
  );
}
