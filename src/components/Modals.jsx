import { useState } from 'react';
import { X, CheckCircle2, Play } from 'lucide-react';
import { submitToWeb3Forms } from '../utils/sendEmail';

export function CourseSyllabusModal({ t, course, onClose, onEnroll }) {
  if (!course) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <span
          className="section-eyebrow"
          style={{ backgroundColor: `${course.color}1A`, color: course.color }}
        >
          {course.category} &bull; {course.duration}
        </span>

        <h3 style={{ margin: '0 0 10px', fontSize: 26, fontWeight: 800 }}>
          {course.title}
        </h3>
        <p style={{ margin: '0 0 20px', color: 'var(--ink-muted)', fontSize: 15.5 }}>
          {course.summary}
        </p>

        <h4 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 800 }}>
          {t.modals.whatYouBuild}
        </h4>
        <ul className="plan-features" style={{ marginBottom: 26 }}>
          {course.syllabus.map((item) => (
            <li key={item}>
              <CheckCircle2
                size={18}
                style={{ color: course.color, flexShrink: 0, marginTop: 3 }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="btn-pill"
          style={{ width: '100%' }}
          onClick={() => {
            onClose();
            onEnroll(course.title);
          }}
        >
          {t.modals.startTrack}
        </button>
      </div>
    </div>
  );
}

export function VideoPreviewModal({ t, video, onClose, onOpenEnroll }) {
  if (!video) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div
          style={{
            height: 210,
            borderRadius: 20,
            background: 'linear-gradient(135deg, #111624 0%, #243052 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            marginBottom: 20,
            gap: 12,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'var(--orange)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Play size={28} fill="#ffffff" />
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.85 }}>
            {t.modals.labPreview}
          </span>
        </div>

        <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800 }}>
          {video.title}
        </h3>
        <p style={{ margin: '0 0 22px', color: 'var(--ink-muted)', fontSize: 15 }}>
          {video.desc}
        </p>

        <button
          type="button"
          className="btn-pill"
          style={{ width: '100%' }}
          onClick={() => {
            onClose();
            onOpenEnroll(t.admissions.plans[1].name);
          }}
        >
          {t.modals.tryLiveSandbox}
        </button>
      </div>
    </div>
  );
}

export function EnrollModal({ t, planName, onClose }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState(t.courses[0].title);
  const [preferredTime, setPreferredTime] = useState('');

  if (!planName) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await submitToWeb3Forms({
        subject: `Zero Learnings Registration: ${planName} (${track})`,
        fields: {
          name,
          email,
          class_type: planName,
          course: track,
          preferred_time: preferredTime || 'Not specified',
        },
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        {status === 'sent' ? (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <CheckCircle2
              size={52}
              style={{ color: 'var(--lime)', margin: '0 auto 14px' }}
            />
            <h3 style={{ margin: '0 0 10px', fontSize: 24, fontWeight: 800 }}>
              {t.modals.welcomeTitle}
              {name || 'Student'}!
            </h3>
            <p style={{ margin: '0 0 24px', color: 'var(--ink-muted)', fontSize: 15.5 }}>
              {t.modals.welcomeDesc1}
              <strong>{planName}</strong> ({track}
              {preferredTime ? ` • ${preferredTime}` : ''})
              {t.modals.welcomeDesc2}
              <strong>{email}</strong>.
            </p>
            <button type="button" className="btn-pill" onClick={onClose}>
              {t.modals.backBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="section-eyebrow">{t.modals.trialBadge}</span>
            <h3 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 800 }}>
              {t.modals.getStartedTitle}
              {planName}
            </h3>
            <p style={{ margin: '0 0 22px', color: 'var(--ink-muted)', fontSize: 15 }}>
              {t.modals.getStartedDesc}
            </p>

            <div className="form-field">
              <label htmlFor="enroll-name">{t.modals.studentName}</label>
              <input
                id="enroll-name"
                type="text"
                required
                placeholder={t.contact.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="enroll-email">{t.modals.emailAddress}</label>
              <input
                id="enroll-email"
                type="email"
                required
                placeholder={t.contact.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="enroll-track">{t.modals.primaryTrack}</label>
              <select
                id="enroll-track"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
              >
                {t.courses.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="enroll-time">{t.modals.preferredTime}</label>
              <input
                id="enroll-time"
                type="text"
                placeholder={t.modals.preferredTimePlaceholder}
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
              />
            </div>

            {status === 'error' && (
              <p style={{ color: 'var(--orange-deep)', fontSize: 14, marginBottom: 14 }}>
                Could not submit registration. Please try again.
              </p>
            )}

            <button
              type="submit"
              className="btn-pill"
              style={{ width: '100%' }}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? t.contact.sendingBtn : t.modals.claimTrial}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
