import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { submitToWeb3Forms } from '../utils/sendEmail';

export default function ContactSection({ t }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(t.courses[0].title);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await submitToWeb3Forms({
        subject: `Zero Learnings Contact: ${topic}`,
        fields: { name, email, course: topic, message },
      });
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title">
            {t.contact.titlePre}
            <span className="accent-orange">{t.contact.titleOrange}</span>
          </h2>
          <p className="section-desc">{t.contact.desc}</p>
        </div>

        <div
          style={{
            maxWidth: 680,
            margin: '0 auto',
            background: '#ffffff',
            border: '1.5px solid var(--border-subtle)',
            borderRadius: 28,
            padding: 36,
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          {status === 'sent' ? (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <CheckCircle2
                size={52}
                style={{ color: 'var(--lime)', margin: '0 auto 14px' }}
              />
              <h3 style={{ margin: '0 0 10px', fontSize: 24, fontWeight: 800 }}>
                {t.contact.successTitle}
              </h3>
              <p style={{ margin: '0 0 24px', color: 'var(--ink-muted)' }}>
                {t.contact.successDesc}
              </p>
              <button
                type="button"
                className="btn-pill"
                onClick={() => setStatus('idle')}
              >
                {t.contact.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">{t.contact.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder={t.contact.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">{t.contact.emailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder={t.contact.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic">{t.contact.topicLabel}</label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {t.courses.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">{t.contact.messageLabel}</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder={t.contact.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    border: '1.5px solid var(--border-subtle)',
                    fontFamily: 'inherit',
                    fontSize: 15,
                    resize: 'vertical',
                  }}
                />
              </div>

              {status === 'error' && (
                <p style={{ color: 'var(--orange-deep)', fontSize: 14, marginBottom: 14 }}>
                  Could not send message. Please check your connection and try again.
                </p>
              )}

              <button
                type="submit"
                className="btn-pill"
                style={{ width: '100%' }}
                disabled={status === 'sending'}
              >
                <Send size={18} />
                <span>
                  {status === 'sending' ? t.contact.sendingBtn : t.contact.submitBtn}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
