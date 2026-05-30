import { useState, useCallback } from 'react';
import './App.css';
import { useLenis } from './hooks/useLenis';
import CanvasBackground from './components/CanvasBackground';
import FilmGrain from './components/FilmGrain';
import CursorGlow from './components/CursorGlow';
import Loader from './components/Loader';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import CinematicSection from './components/CinematicSection';
import ProductStorySection from './components/ProductStorySection';
import ImmersiveSection from './components/ImmersiveSection';
import FinalSection from './components/FinalSection';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  useLenis();

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      {/* ── Global cinematic layers (always visible) ── */}
      <FilmGrain />
      <CursorGlow />

      {/* ── Preloader ── */}
      <Loader onComplete={handleLoadComplete} />

      {/* ── Scroll-driven canvas ── */}
      <CanvasBackground />

      {/* ── Main content ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          pointerEvents: isLoaded ? 'auto' : 'none',
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        <Navigation />

        {/* 1 · Hero */}
        <HeroSection />

        {/* ── Luxury separator ── */}
        <MarqueeSection />

        {/* 2 · Cinematic scroll text */}
        <CinematicSection />

        {/* ── Luxury separator ── */}
        <MarqueeSection />

        {/* 3 · Product Story */}
        <ProductStorySection />

        {/* 4 · Immersive Experience */}
        <ImmersiveSection />

        {/* 5 · Final CTA + Footer */}
        <FinalSection />
      </div>
    </>
  );
}
