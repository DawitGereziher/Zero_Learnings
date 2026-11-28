import { Check } from 'lucide-react';

export default function AdmissionsSection({ t, onOpenEnroll }) {
  return (
    <section id="admissions" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.admissions.eyebrow}</span>
          <h2 className="section-title">
            {t.admissions.titlePre}
            <span className="accent-orange">{t.admissions.titleOrange}</span>
            {t.admissions.titleMid}
            <span className="accent-lime">{t.admissions.titleLime}</span>
          </h2>
          <p className="section-desc">{t.admissions.desc}</p>
        </div>

        <div className="plans-grid">
          {t.admissions.plans.map((plan) => (
            <div
              key={plan.id}
              className={`plan-card ${plan.featured ? 'plan-card--featured' : ''}`}
            >
              {plan.featured && (
                <span className="plan-popular">{t.admissions.popularBadge}</span>
              )}

              <div>
                <h3 className="plan-name">{plan.name}</h3>
                <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-muted)' }}>
                  {plan.desc}
                </p>

                <div className="plan-price">
                  <span className="plan-amount">
                    {plan.price} {t.admissions.currency}
                  </span>
                  <span className="plan-period">{t.admissions.perHour}</span>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check
                        size={18}
                        style={{ color: 'var(--lime)', flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`btn-pill ${plan.featured ? '' : 'btn-pill--dark'}`}
                style={{ width: '100%' }}
                onClick={() => onOpenEnroll(plan.name)}
              >
                {t.admissions.enrollPrefix}
                {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
