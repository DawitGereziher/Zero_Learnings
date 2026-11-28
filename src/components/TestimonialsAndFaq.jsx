import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function TestimonialsAndFaq({ t, onOpenEnroll }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section id="testimonial" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t.testimonialsSection.eyebrow}</span>
            <h2 className="section-title">
              {t.testimonialsSection.titlePre}
              <span className="accent-orange">{t.testimonialsSection.titleOrange}</span>
              {t.testimonialsSection.titleMid}
              <span className="accent-lime">{t.testimonialsSection.titleLime}</span>
            </h2>
            <p className="section-desc">{t.testimonialsSection.desc}</p>
          </div>

          <div className="testimonials-grid">
            {t.testimonialsSection.items.map((item) => (
              <article key={item.name} className="testimonial-card">
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>

                <div className="testimonial-author">
                  <div
                    className="testimonial-avatar"
                    style={{ backgroundColor: item.bg }}
                  >
                    <img src={item.avatar} alt={item.name} />
                  </div>
                  <div>
                    <p className="testimonial-name">{item.name}</p>
                    <p className="testimonial-role">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t.faqSection.eyebrow}</span>
            <h2 className="section-title">
              {t.faqSection.titlePre}
              <span className="accent-orange">{t.faqSection.titleOrange}</span>
              {t.faqSection.titleMid}
              <span className="accent-lime">{t.faqSection.titleLime}</span>
            </h2>
          </div>

          <div className="faq-list">
            {t.faqSection.items.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && <p className="faq-answer">{faq.a}</p>}
                </div>
              );
            })}
          </div>

          <div className="cta-banner" style={{ marginTop: 84 }}>
            <div>
              <h2>
                {t.ctaBanner.titlePre}
                <span style={{ color: 'var(--orange)' }}>{t.ctaBanner.word1}</span>
                {t.ctaBanner.mid}
                <span style={{ color: 'var(--yellow)' }}>{t.ctaBanner.word2}</span>
                {t.ctaBanner.mid2}
                <span style={{ color: 'var(--lime)' }}>{t.ctaBanner.word3}</span>?
              </h2>
              <p>{t.ctaBanner.desc}</p>
            </div>

            <button
              type="button"
              className="btn-pill"
              style={{ flexShrink: 0 }}
              onClick={() => onOpenEnroll(t.admissions.plans[1].name)}
            >
              <span>{t.ctaBanner.button}</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
