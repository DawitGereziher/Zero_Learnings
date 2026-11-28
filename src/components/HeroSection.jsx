export default function HeroSection({ t, onOpenVideo, onOpenEnroll }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-art" aria-hidden="true">
        <img src="/assets/figma/a90a6.svg" alt="" />
      </div>

      <div className="container hero-grid">
        <div>
          <h1 className="hero-title">
            <span className="accent-orange">{t.hero.titleStart}</span>{' '}
            {t.hero.titleMid} <br />
            <span className="accent-lime">{t.hero.titleEnd}</span>
            <span className="hero-sparkle-inline" aria-hidden="true">
              <img src="/assets/figma/28c06.svg" alt="" width={58} height={58} />
            </span>
          </h1>

          <p className="hero-subtitle">
            {t.hero.subtitlePre}
            <strong>{t.hero.subtitleTracks}</strong>
            {t.hero.subtitlePost}
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-pill"
              onClick={() => onOpenEnroll(t.admissions.plans[1].name)}
            >
              <span>{t.hero.knowMore}</span>
              <img src="/assets/figma/6c2d8.svg" alt="" width={24} height={24} />
            </button>
            <a href="#courses" className="btn-pill btn-pill--outline">
              {t.hero.trySandbox}
            </a>
          </div>

          <div className="creators-bar">
            <div className="creators-avatars">
              <div className="creator-avatar-wrap">
                <div className="creator-avatar-ring creator-avatar-ring--cyan">
                  <img src="/assets/download.jpg" alt="African student learning online" />
                </div>
              </div>
              <div className="creator-avatar-wrap">
                <div className="creator-avatar-ring creator-avatar-ring--yellow">
                  <img src="/assets/download (1).jpg" alt="African student learning online" />
                </div>
              </div>
              <div className="creator-avatar-wrap">
                <div className="creator-avatar-ring creator-avatar-ring--blue">
                  <img src="/assets/figma/7efd0.png" alt="Online coding student" />
                </div>
              </div>
            </div>

            <div className="creators-divider" aria-hidden="true" />

            <div>
              <p className="creators-stat-num">
                {t.hero.creatorsCount}
                <br />
                {t.hero.creatorsLabel}
              </p>
              <p className="creators-stat-sub">
                {t.hero.creatorsSub1}
                <br />
                {t.hero.creatorsSub2}
                <strong>{t.hero.creatorsBold}</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="hero-collage">
          <div className="collage-sparkle collage-sparkle--top" aria-hidden="true">
            <img src="/assets/figma/32ce2.svg" alt="" width={82} height={82} />
          </div>
          <div className="collage-sparkle collage-sparkle--left" aria-hidden="true">
            <img src="/assets/figma/2e36d.svg" alt="" width={82} height={82} />
          </div>
          <div className="collage-sparkle collage-sparkle--bottom" aria-hidden="true">
            <img src="/assets/figma/bce1a.svg" alt="" width={75} height={75} />
          </div>

          <div className="collage-card collage-card--circle">
            <img
              className="collage-photo"
              src="/assets/figma/92efe.png"
              alt="Student learning Basic IT foundations"
            />
          </div>

          <div className="collage-card collage-card--yellow">
            <img
              className="collage-photo"
              src="/assets/figma/b8140.png"
              alt="Student coding a web project on laptop"
            />
            <button
              type="button"
              className="collage-play-btn"
              aria-label={t.hero.video1Title}
              onClick={() =>
                onOpenVideo({
                  title: t.hero.video1Title,
                  desc: t.hero.video1Desc,
                })
              }
            >
              <img src="/assets/figma/b2d71.svg" alt="" width={60} height={60} />
            </button>
          </div>

          <div className="collage-card collage-card--lime">
            <img
              className="collage-photo"
              src="/assets/figma/0360a.png"
              alt="Instructor mentoring ethical hacking lab"
            />
            <button
              type="button"
              className="collage-play-btn"
              aria-label={t.hero.video2Title}
              onClick={() =>
                onOpenVideo({
                  title: t.hero.video2Title,
                  desc: t.hero.video2Desc,
                })
              }
            >
              <img src="/assets/figma/b2d71.svg" alt="" width={60} height={60} />
            </button>
          </div>

          <div className="collage-card collage-card--dshape">
            <img
              className="collage-photo"
              src="/assets/figma/dfd83.png"
              alt="Graduating Zero Learnings creator"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
