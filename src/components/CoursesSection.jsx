import { useState } from 'react';
import { Gamepad2, ShieldCheck, Globe, Monitor, ArrowRight, Clock, Layers } from 'lucide-react';

const ICON_MAP = {
  gamedev: Gamepad2,
  hacking: ShieldCheck,
  web: Globe,
  basicit: Monitor,
};

export default function CoursesSection({ t, onSelectCourse }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleCourses =
    activeFilter === 'All'
      ? t.courses
      : t.courses.filter((course) => course.category === activeFilter);

  return (
    <section id="courses" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.coursesSection.eyebrow}</span>
          <h2 className="section-title">
            {t.coursesSection.titlePre}
            <span className="accent-orange">{t.coursesSection.titleOrange}</span>
            {t.coursesSection.titleMid}
            <span className="accent-lime">{t.coursesSection.titleLime}</span>
          </h2>
          <p className="section-desc">{t.coursesSection.desc}</p>
        </div>

        <div className="track-filters" role="tablist" aria-label="Course Tracks">
          {t.coursesSection.filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.key}
              className={`filter-pill ${activeFilter === filter.key ? 'filter-pill--active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="courses-grid">
          {visibleCourses.map((course) => {
            const Icon = ICON_MAP[course.id] || Globe;
            return (
              <article key={course.id} className="course-card">
                <div>
                  <div className="course-card-top">
                    <div
                      className="course-icon-box"
                      style={{ backgroundColor: course.color }}
                    >
                      <Icon size={28} />
                    </div>
                    <span className="course-badge">{course.badge}</span>
                  </div>

                  <h3 className="course-title" style={{ marginTop: 20 }}>
                    {course.title}
                  </h3>
                  <p className="course-summary">{course.summary}</p>

                  <div className="course-tags">
                    {course.tags.map((tag) => (
                      <span key={tag} className="course-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="course-card-footer">
                  <div className="course-meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Clock size={16} />
                      {course.duration}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Layers size={16} />
                      {course.projects}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="course-link-btn"
                    onClick={() => onSelectCourse(course)}
                  >
                    {t.coursesSection.viewSyllabus} <ArrowRight size={17} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
