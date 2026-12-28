import { useSyncExternalStore } from 'react';
import { ChevronDown } from 'lucide-react';
import PublicAssetImage from '@/components/PublicAssetImage';
import type { OpenModalHandler } from '@/types/modal';

interface HeroProps {
  onOpenModal: OpenModalHandler;
}


const HERO_TEXT = {
  galleryCta: 'Посмотреть клуб',
} as const;

const DESKTOP_QUERY = '(min-width: 768px)';
const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;
const getDesktopServerSnapshot = () => false;

// Introduces the club using its existing photos.
export default function Hero({ onOpenModal }: HeroProps) {
  const desktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getDesktopServerSnapshot);
  // Moves visitors directly to the club photo gallery.
  const handleScrollToGallery = () => {
    document.getElementById('flors-anchor')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section aria-label="UltraPro: фотографии клуба" className="home-hero relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#05060a] md:flex-row md:items-center">
      <h1 className="sr-only">Твоё время стать сильнее</h1>
      <div className="flex min-h-[100svh] w-full flex-col md:hidden">
        <div className="relative flex min-h-[280px] flex-1 flex-col overflow-hidden">
          {!desktop && <PublicAssetImage src={`${import.meta.env.BASE_URL}sections/hero-gym-gray-mobile.png`} alt="" loading="eager" fetchPriority="high" sizes="100vw" showPlaceholder={false} pictureClassName="absolute inset-0 block h-full w-full" className="h-full w-full object-cover object-center" />}
          <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
          <div className="absolute inset-y-[20%] left-[27%] w-[73%] overflow-hidden" aria-hidden="true">
            {!desktop && <PublicAssetImage src={`${import.meta.env.BASE_URL}sections/hero-gym-gray-mobile.png`} alt="" loading="eager" sizes="100vw" showPlaceholder={false} pictureClassName="block h-full w-full" className="h-full w-full object-cover object-center" />}
          </div>
          <p className="relative z-10 px-4 pt-[4.75rem] text-[clamp(0.65rem,2.7vw,1.15rem)] font-bold uppercase text-[#fff]">Фитнес-клуб UltraPro в Волжском</p>
          <div className="relative z-10 my-auto w-full">
            <svg viewBox="0 0 780 220" className="block w-full" aria-hidden="true">
              <defs>
                <filter id="hero-text-outline" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
                  <feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="expanded" />
                  <feComposite in="expanded" in2="SourceAlpha" operator="out" result="outline" />
                  <feFlood floodColor="#e4edf5" result="color" />
                  <feComposite in="color" in2="outline" operator="in" />
                </filter>
              </defs>
              <text x="32" y="78" fill="#fff" fontSize="82" fontWeight="900" letterSpacing="-3" textLength="716" lengthAdjust="spacingAndGlyphs">ТВОЕ ВРЕМЯ СТАТЬ</text>
              <text x="6" y="211" fill="#05060a" fillOpacity="0.5" fontSize="165" fontWeight="900" letterSpacing="2" textLength="766" lengthAdjust="spacingAndGlyphs">СИЛЬНЕЕ</text>
              <text x="6" y="211" fill="#fff" filter="url(#hero-text-outline)" fontSize="165" fontWeight="900" letterSpacing="2" textLength="766" lengthAdjust="spacingAndGlyphs">СИЛЬНЕЕ</text>
            </svg>
          </div>
        </div>
        <div className="bg-[#05060a] px-4 py-3">
          <button type="button" onClick={() => onOpenModal({ topic: 'free_trial' })} className="hero-ticket relative flex min-h-[68px] w-full items-stretch overflow-hidden text-left uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" aria-label="Записаться на первое бесплатное занятие">
            <svg viewBox="0 0 720 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <pattern id="ticket-notches" width="720" height="16" patternUnits="userSpaceOnUse"><rect width="720" height="16" fill="white" /><circle cx="0" cy="8" r="6" fill="black" /><circle cx="720" cy="8" r="6" fill="black" /></pattern>
                <mask id="ticket-edge"><rect width="720" height="140" fill="url(#ticket-notches)" /></mask>
              </defs>
              <g mask="url(#ticket-edge)"><rect width="720" height="140" fill="#e6e1d8" /><path d="M500 0H720V140H468Z" fill="#234563" /><path d="M500 0L468 140" stroke="#12191b" strokeWidth="3" strokeDasharray="4 4" /></g>
            </svg>
            <span className="relative flex w-[67%] items-center px-4 py-3 text-[clamp(0.85rem,3.7vw,1.7rem)] font-black leading-[1.05] tracking-[-0.05em] text-[#12191b]"><span className="block w-[125%] origin-left scale-x-[0.8] whitespace-nowrap">Твой билет на первое<br />бесплатное занятие</span></span>
            <span className="relative flex w-[33%] items-center justify-center py-3 text-center text-[clamp(0.8rem,3.5vw,1.6rem)] font-black leading-[1.05] tracking-[-0.04em] text-[#fff]"><span className="block w-[125%] scale-x-[0.8] whitespace-nowrap">Не забудь<br />записаться</span></span>
          </button>
        </div>
        <button type="button" onClick={handleScrollToGallery} className="relative min-h-[200px] w-full overflow-hidden px-4 pt-3 pb-24 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white">
          {!desktop && <PublicAssetImage src={`${import.meta.env.BASE_URL}sections/hero-functional-mobile.png`} alt="" loading="lazy" sizes="100vw" showPlaceholder={false} pictureClassName="absolute inset-0 block h-full w-full" className="h-full w-full object-cover object-center" />}
          <span className="absolute inset-0 bg-black/65" aria-hidden="true" />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05060a] to-transparent" aria-hidden="true" />
          <span className="relative block whitespace-nowrap text-[clamp(1.2rem,5.2vw,2.5rem)] font-black uppercase leading-none tracking-[-0.05em] text-[#fff]">Больше, чем просто зал</span>
          <span className="relative mt-2 grid grid-cols-[1.3fr_0.65fr_1fr] gap-2 text-center text-[#fff]">
            <span><span className="block text-[clamp(2.5rem,10vw,5rem)] font-black leading-none tracking-[-0.06em] text-transparent" style={{ WebkitTextStroke: '1px #e4edf5' }}>1800</span><span className="block text-[clamp(0.65rem,2.6vw,1rem)] font-bold">м² для тренировок</span></span>
            <span><span className="block text-[clamp(2.5rem,10vw,5rem)] font-black leading-none tracking-[-0.06em] text-transparent" style={{ WebkitTextStroke: '1px #e4edf5' }}>2</span><span className="block text-[clamp(0.65rem,2.6vw,1rem)] font-bold">этажа</span></span>
            <span><span className="sr-only">50+</span><span className="flex items-center justify-center text-[clamp(2.5rem,10vw,5rem)] font-black leading-none tracking-[-0.06em] text-transparent" aria-hidden="true"><span style={{ WebkitTextStroke: '1px #e4edf5' }}>50</span><svg viewBox="0 0 50 50" className="ml-[0.03em] h-[0.65em] w-[0.65em] shrink-0" fill="none"><path d="M19 3H31V19H47V31H31V47H19V31H3V19H19Z" stroke="#e4edf5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg></span><span className="block text-[clamp(0.65rem,2.6vw,1rem)] font-bold">тренажёров</span></span>
          </span>
          <span className="relative mt-4 flex w-full items-center justify-center gap-2 text-sm font-bold text-[#a4c7df]">{HERO_TEXT.galleryCta}<ChevronDown className="h-5 w-5" aria-hidden="true" /></span>
        </button>
      </div>
      <div className="relative hidden min-h-[100svh] w-full flex-col overflow-hidden md:flex">
        {desktop && <PublicAssetImage src={`${import.meta.env.BASE_URL}sections/hero-gym-gray-desktop.png`} alt="" loading="eager" fetchPriority="high" sizes="(max-aspect-ratio: 1672/941) 178vh, 100vw" showPlaceholder={false} pictureClassName="absolute inset-0 block h-full w-full" className="h-full w-full object-cover object-center" />}
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#05060a] to-transparent" aria-hidden="true" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center px-8 pt-28 pb-28 lg:pb-16">
          <p className="text-center text-sm font-bold uppercase tracking-wide text-[#fff] lg:text-base">Фитнес-клуб UltraPro в Волжском</p>
          <div className="my-auto w-full max-w-[1000px] py-3 md:max-lg:max-w-[min(100%,65svh)] lg:py-6">
            <svg viewBox="0 0 780 220" className="block w-full" aria-hidden="true">
              <defs><filter id="hero-desktop-text-outline" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="expanded" /><feComposite in="expanded" in2="SourceAlpha" operator="out" result="outline" /><feFlood floodColor="#e4edf5" result="color" /><feComposite in="color" in2="outline" operator="in" /></filter></defs>
              <text x="32" y="78" fill="#fff" fontSize="82" fontWeight="900" letterSpacing="-3" textLength="716" lengthAdjust="spacingAndGlyphs">ТВОЕ ВРЕМЯ СТАТЬ</text>
              <text x="6" y="211" fill="#05060a" fillOpacity="0.5" fontSize="165" fontWeight="900" letterSpacing="2" textLength="766" lengthAdjust="spacingAndGlyphs">СИЛЬНЕЕ</text>
              <text x="6" y="211" fill="#fff" filter="url(#hero-desktop-text-outline)" fontSize="165" fontWeight="900" letterSpacing="2" textLength="766" lengthAdjust="spacingAndGlyphs">СИЛЬНЕЕ</text>
            </svg>
          </div>
          <div className="flex w-full flex-col items-center gap-4 lg:gap-6">
            <button type="button" onClick={() => onOpenModal({ topic: 'free_trial' })} className="hero-ticket relative flex min-h-20 w-full max-w-xl items-stretch overflow-hidden text-left uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:min-h-24" aria-label="Записаться на первое бесплатное занятие">
              <svg viewBox="0 0 720 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <defs><pattern id="desktop-ticket-notches" width="720" height="16" patternUnits="userSpaceOnUse"><rect width="720" height="16" fill="white" /><circle cx="0" cy="8" r="6" fill="black" /><circle cx="720" cy="8" r="6" fill="black" /></pattern><mask id="desktop-ticket-edge"><rect width="720" height="140" fill="url(#desktop-ticket-notches)" /></mask></defs>
                <g mask="url(#desktop-ticket-edge)"><rect width="720" height="140" fill="#e6e1d8" /><path d="M500 0H720V140H468Z" fill="#234563" /><path d="M500 0L468 140" stroke="#12191b" strokeWidth="3" strokeDasharray="4 4" /></g>
              </svg>
              <span className="relative flex w-[67%] items-center px-5 py-4 text-[clamp(0.9rem,1.8vw,1.55rem)] font-black leading-[1.05] tracking-[-0.05em] text-[#12191b]"><span className="block w-[125%] origin-left scale-x-[0.8] whitespace-nowrap">Твой билет на первое<br />бесплатное занятие</span></span>
              <span className="relative flex w-[33%] items-center justify-center py-4 text-center text-[clamp(0.85rem,1.65vw,1.45rem)] font-black leading-[1.05] tracking-[-0.04em] text-[#fff]"><span className="block w-[125%] scale-x-[0.8] whitespace-nowrap">Не забудь<br />записаться</span></span>
            </button>
            <button type="button" onClick={handleScrollToGallery} className="w-full max-w-xl text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <span className="block text-[clamp(1.25rem,2.2vw,2rem)] font-black uppercase leading-none tracking-[-0.05em] text-[#fff]">Больше, чем просто зал</span>
              <span className="mt-3 grid grid-cols-3 gap-3 text-center text-[#fff]">
                <span><span className="block text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-none tracking-[-0.06em] text-transparent" style={{ WebkitTextStroke: '1px #e4edf5' }}>1800</span><span className="text-sm font-bold">м² для тренировок</span></span>
                <span><span className="block text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-none tracking-[-0.06em] text-transparent" style={{ WebkitTextStroke: '1px #e4edf5' }}>2</span><span className="text-sm font-bold">этажа</span></span>
                <span><span className="sr-only">50+</span><span className="flex items-center justify-center text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-none tracking-[-0.06em] text-transparent" aria-hidden="true"><span style={{ WebkitTextStroke: '1px #e4edf5' }}>50</span><svg viewBox="0 0 50 50" className="ml-[0.03em] h-[0.65em] w-[0.65em] shrink-0" fill="none"><path d="M19 3H31V19H47V31H31V47H19V31H3V19H19Z" stroke="#e4edf5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg></span><span className="text-sm font-bold">тренажёров</span></span>
              </span>
              <span className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-[#a4c7df]">{HERO_TEXT.galleryCta}<ChevronDown className="h-5 w-5" aria-hidden="true" /></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
