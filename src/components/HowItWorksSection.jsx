export default function HowItWorksSection({ t }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.howItWorks.eyebrow}</span>
          <h2 className="section-title">
            {t.howItWorks.titlePre}
            <span className="accent-orange">{t.howItWorks.titleOrange}</span>
            {t.howItWorks.titleMid}
            <span className="accent-lime">{t.howItWorks.titleLime}</span>
            {t.howItWorks.titlePost}
          </h2>
          <p className="section-desc">{t.howItWorks.desc}</p>
        </div>

        <div className="steps-grid">
          {t.howItWorks.steps.map((item) => (
            <div key={item.step} className="step-card">
              <div
                className="step-number"
                style={{
                  backgroundColor: item.color,
                  color: item.textColor || '#ffffff',
                }}
              >
                {item.step}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
