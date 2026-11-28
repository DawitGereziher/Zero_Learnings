import { useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/landingData';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CoursesSection from './components/CoursesSection';
import HowItWorksSection from './components/HowItWorksSection';
import AdmissionsSection from './components/AdmissionsSection';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import {
  CourseSyllabusModal,
  VideoPreviewModal,
  EnrollModal,
} from './components/Modals';

export default function App() {
  const [lang, setLang] = useState('en');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [enrollPlan, setEnrollPlan] = useState(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'am' : 'en'));

  return (
    <>
      <Header
        lang={lang}
        onToggleLang={toggleLang}
        t={t}
        onOpenEnroll={setEnrollPlan}
      />

      <main>
        <HeroSection
          t={t}
          onOpenVideo={setSelectedVideo}
          onOpenEnroll={setEnrollPlan}
        />
        <CoursesSection t={t} onSelectCourse={setSelectedCourse} />
        <HowItWorksSection t={t} />
        <AdmissionsSection t={t} onOpenEnroll={setEnrollPlan} />
        <TestimonialsAndFaq t={t} onOpenEnroll={setEnrollPlan} />
        <ContactSection t={t} />
      </main>

      <Footer t={t} />

      <CourseSyllabusModal
        t={t}
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnroll={setEnrollPlan}
      />
      <VideoPreviewModal
        t={t}
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onOpenEnroll={setEnrollPlan}
      />
      <EnrollModal
        t={t}
        planName={enrollPlan}
        onClose={() => setEnrollPlan(null)}
      />
    </>
  );
}
