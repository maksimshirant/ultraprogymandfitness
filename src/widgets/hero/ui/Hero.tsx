import { useEffect, useRef, useState } from 'react';
import { ChevronsRight } from 'lucide-react';
import { BalancedHeading } from '@/components/typography/BalancedHeading';
import PublicAssetImage from '@/components/PublicAssetImage';
import type { OpenModalHandler } from '@/types/modal';
import './Hero.mobile.css';

interface HeroProps {
  onOpenModal: OpenModalHandler;
}


const HERO_TEXT = {
  area: '2 этажа и 1 800 м² для тренировок',
  amenities: ['Кардиозона', 'Кроссфит', 'Единоборства', 'Групповые тренировки', 'Сауна', 'Детская зона'],
  cta: 'Записаться на тренировку',
  galleryCta: 'Посмотреть клуб',
} as const;

const HERO_SLIDES = [
  { src: `${import.meta.env.BASE_URL}sections/hero-gym-gray-desktop.png`, mobileSrc: `${import.meta.env.BASE_URL}sections/hero-gym-gray-mobile.png`, label: 'Тренажёрный зал', position: 'center' },
  { src: `${import.meta.env.BASE_URL}sections/hero-cardio.png`, mobileSrc: `${import.meta.env.BASE_URL}sections/hero-cardio-mobile.png`, label: 'Кардиозона', position: 'center' },
  { src: `${import.meta.env.BASE_URL}sections/hero-functional.png`, mobileSrc: `${import.meta.env.BASE_URL}sections/hero-functional-mobile.png`, label: 'Функциональная зона', position: 'center' },
] as const;

// Introduces the club over a controllable slideshow of its existing photos.
export default function Hero({ onOpenModal }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState(() => HERO_SLIDES.map(() => false));
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(() =>
    typeof document === 'undefined' || document.visibilityState !== 'hidden',
  );
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const heroRef = useRef<HTMLElement>(null);

  // Stops automatic movement when the visitor enables reduced motion or hides the tab.
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreference = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    // Avoids advancing slides while the document is in the background.
    const handleVisibilityChange = () => setIsPageVisible(document.visibilityState !== 'hidden');

    motionPreference.addEventListener('change', handleMotionPreference);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      motionPreference.removeEventListener('change', handleMotionPreference);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Suspends the slideshow after the first screen scrolls out of view.
  useEffect(() => {
    if (!heroRef.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroVisible(entry.isIntersecting);
    });
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Advances only to a loaded photo and gives every selected frame a full six seconds.
  useEffect(() => {
    if (prefersReducedMotion || hasFocusWithin || !isPageVisible || !isHeroVisible) return;
    const nextSlide = (activeSlide + 1) % HERO_SLIDES.length;
    if (!loadedSlides[nextSlide]) return;

    const timeoutId = window.setTimeout(() => setActiveSlide(nextSlide), 6000);
    return () => window.clearTimeout(timeoutId);
  }, [activeSlide, loadedSlides, prefersReducedMotion, hasFocusWithin, isPageVisible, isHeroVisible]);

  // Keeps the current frame visible until a background photo has finished loading.
  const markSlideLoaded = (index: number) => {
    setLoadedSlides((previous) => previous[index]
      ? previous
      : previous.map((isLoaded, slideIndex) => slideIndex === index || isLoaded));
  };

  // Moves visitors directly to the club photo gallery.
  const handleScrollToGallery = () => {
    document.getElementById('flors-anchor')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      ref={heroRef}
      onFocusCapture={() => setHasFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocusWithin(false);
      }}
      aria-label="Фитнес-клуб UltraPro в Волжском"
      className="home-hero relative flex min-h-[100svh] items-center overflow-hidden bg-[#05060a]"
    >
      <div className="hero-media-layer pointer-events-none absolute inset-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (index === 0 || loadedSlides[index - 1]) && (
          <div key={slide.src} className="hero-slide absolute inset-0" style={{ opacity: index === activeSlide ? 1 : 0 }}>
            <PublicAssetImage src={slide.src} mobileSrc={slide.mobileSrc} alt="" loading="eager" fetchPriority={index === 0 ? 'high' : 'low'} sizes="(max-aspect-ratio: 1672/941) 178vh, 100vw" showPlaceholder={false} onLoad={() => markSlideLoaded(index)} pictureClassName="block h-full w-full" className="h-full w-full object-cover" style={{ objectPosition: slide.position }} />
          </div>
        ))}
      </div>
      <div className="hero-overlay-layer pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,10,0.64)_0%,rgba(5,6,10,0.24)_18%,rgba(5,6,10,0.46)_48%,rgba(5,6,10,0.68)_72%,rgba(5,6,10,0.94)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05060a] to-transparent" />
      <div className="hero-mobile-layout relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 pb-20 pt-20 text-center sm:px-6 lg:px-8 lg:pb-8 lg:pt-24">
        <p className="hero-mobile-kicker mb-3 text-[0.625rem] lg:mb-5 font-bold uppercase tracking-[0.13em] text-[#dbe7f2] sm:text-xs sm:tracking-[0.2em]">
          Фитнес-клуб UltraPro в Волжском
        </p>
        <BalancedHeading as="h1" className="text-[clamp(1.65rem,10vw,6rem)] font-black leading-[0.98] tracking-[-0.045em] text-[#fff] lg:text-[clamp(6rem,9.65vw,8.75rem)]">
          <span className="block whitespace-nowrap">ТВОЕ ВРЕМЯ</span>
          <span className="block whitespace-nowrap">СТАТЬ СИЛЬНЕЕ</span>
        </BalancedHeading>
        <p className="hero-mobile-area mt-3 text-sm font-medium sm:mt-5 text-[#e2e8ee] sm:text-lg">{HERO_TEXT.area}</p>
        <div className="hero-mobile-actions mt-4 flex w-full max-w-[340px] sm:mt-5 flex-col items-center gap-3 lg:max-w-none lg:flex-row lg:justify-center">
            <button type="button" onClick={() => onOpenModal({ topic: 'free_trial' })} className="hero-cta hero-cta-primary hero-mobile-booking">
              <svg className="hero-cta-shape" viewBox="0 0 340 56" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,1 339,1 339,31 315,55 1,55 1,29" vectorEffect="non-scaling-stroke" /></svg>
              <span className="hero-cta-sheen" aria-hidden="true" />
              <span className="hero-cta-label"><span>{HERO_TEXT.cta}</span></span>
              <ChevronsRight aria-hidden="true" />
            </button>
            <button type="button" onClick={handleScrollToGallery} className="hero-cta hero-cta-secondary hero-mobile-gallery">
              <svg className="hero-cta-shape" viewBox="0 0 340 56" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,1 339,1 339,31 315,55 1,55 1,29" vectorEffect="non-scaling-stroke" /></svg>
              <span className="hero-cta-label"><span>{HERO_TEXT.galleryCta}</span></span>
              <ChevronsRight aria-hidden="true" />
            </button>
        </div>
        <p className="hero-mobile-note mt-3 text-[0.6875rem] leading-relaxed text-[#e2e8ee] sm:text-sm">Первое посещение бесплатно по записи.</p>
        <p aria-hidden="true" className="hero-mobile-zones-title">Возможности клуба</p>
        <ul aria-label="Возможности клуба" className="hero-mobile-zones mt-4 flex max-w-[60rem] flex-wrap justify-center gap-x-4 gap-y-1.5 border-t border-white/25 pt-3 text-center text-xs text-[#e2e8ee] sm:gap-x-6 lg:mt-7 lg:gap-x-8 lg:pt-4 lg:text-sm">
          {HERO_TEXT.amenities.map((amenity, index) => (
            <li key={amenity} className="whitespace-nowrap">
              <span className="hero-mobile-zone-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {amenity}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
