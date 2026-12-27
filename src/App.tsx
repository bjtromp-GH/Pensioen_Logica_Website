import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Calculator } from './components/Calculator';
import { PillarsSection } from './components/PillarsSection';
import { VideoLibrary } from './components/VideoLibrary';
import { FocusStatement } from './components/FocusStatement';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import type { VideoCategory } from './data/videos';

export function App() {
  const [videoCategory, setVideoCategory] = useState<VideoCategory>('Alles');

  const jumpToVideoCategory = (category: VideoCategory) => {
    setVideoCategory(category);
    const el = document.getElementById('videos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#001635]">
      <a href="#hoofdinhoud" className="skip-link visually-hidden">
        Ga direct naar de hoofdinhoud
      </a>

      <Navbar />

      <main id="hoofdinhoud" tabIndex={-1} className="outline-none">
        <Hero onSelectVideoCategory={jumpToVideoCategory} />
        <MarqueeStrip />
        <Calculator />
        <PillarsSection onSelectVideoCategory={jumpToVideoCategory} />
        <VideoLibrary
          selectedCategory={videoCategory}
          onCategoryChange={setVideoCategory}
        />
        <FocusStatement />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
