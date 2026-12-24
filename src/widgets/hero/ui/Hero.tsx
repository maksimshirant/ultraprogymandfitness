import { ChevronDown, ChevronRight, ChevronsRight } from 'lucide-react';
import { BalancedHeading } from '@/components/typography/BalancedHeading';
import PublicAssetImage from '@/components/PublicAssetImage';
import type { OpenModalHandler } from '@/types/modal';

interface HeroProps {
  onOpenModal: OpenModalHandler;
}


const HERO_TEXT = {
  cta: 'Записаться на тренировку',
  galleryCta: 'Посмотреть клуб',
} as const;

// Introduces the club using its existing photos.
export default function Hero({ onOpenModal }: HeroProps) {
  // Moves visitors directly to the club photo gallery.
  const handleScrollToGallery = () => {
    document.getElementById('flors-anchor')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section aria-label="UltraPro: фотографии клуба" className="home-hero relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#05060a] md:flex-row md:items-center">
      <div className="hero-media-layer pointer-events-none absolute inset-0" aria-hidden="true">
        <PublicAssetImage src={`${import.meta.env.BASE_URL}sections/hero-gym-gray-desktop.png`} mobileSrc={`${import.meta.env.BASE_URL}sections/hero-gym-gray-mobile.png`} alt="" loading="eager" fetchPriority="high" sizes="(max-aspect-ratio: 1672/941) 178vh, 100vw" showPlaceholder={false} pictureClassName="block h-full w-full" className="h-full w-full object-cover object-center" />
      </div>
      <div className="hero-overlay-layer pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,10,0.08)_20%,rgba(5,6,10,0.52)_55%,#05060a_100%)] md:bg-[linear-gradient(90deg,rgba(5,6,10,0.68)_0%,rgba(5,6,10,0.4)_45%,rgba(5,6,10,0.08)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05060a] to-transparent" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-none flex-col px-4 pt-24 pb-5 sm:px-6 md:block md:pt-36 md:pb-36 lg:px-8 lg:pt-36 lg:pb-40">
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05060a] to-transparent md:hidden" aria-hidden="true" />
        <div className="relative flex w-full flex-col">
          <p className="mb-3 text-[clamp(1rem,4.5vw,1.5rem)] font-black leading-[1.08] tracking-[-0.055em] text-[#fff] md:mb-6">
            <span className="block w-[142.857%] origin-left scale-x-[0.7] whitespace-nowrap uppercase">Фитнес-клуб UltraPro в Волжском</span>
          </p>
          <BalancedHeading as="h1" className="text-[min(14vw,12rem)] font-black leading-[1.08] tracking-[-0.035em] text-[#fff]">
            <span className="block w-[142.857%] origin-left scale-x-[0.7] whitespace-nowrap uppercase">ТВОЕ ВРЕМЯ<br />СТАТЬ СИЛЬНЕЕ</span>
          </BalancedHeading>
          <div className="mt-2 text-sm text-white/80 md:hidden">Тренируйся в своём ритме.</div>
          <div className="order-3 mt-5 w-full max-w-xl text-[#fff] md:order-none md:mt-8">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70"><span className="h-px w-5 bg-[#a4c7df]" aria-hidden="true" />Пространство UltraPro</p>
            <div className="mt-3 grid grid-cols-[1.3fr_0.7fr_0.9fr]">
              <div className="min-w-0 pr-2"><p className="whitespace-nowrap text-[clamp(1.35rem,6vw,2rem)] font-bold leading-tight md:text-4xl">1 800 <span className="text-sm font-semibold text-[#a4c7df]">м²</span></p><p className="mt-1 text-[11px] text-white/70 md:text-sm">для тренировок</p></div>
              <div className="min-w-0 border-l border-white/25 px-3"><p className="text-[clamp(1.35rem,6vw,2rem)] font-bold leading-tight md:text-4xl">2</p><p className="mt-1 text-[11px] text-white/70 md:text-sm">этажа</p></div>
              <div className="min-w-0 border-l border-white/25 pl-3"><p className="text-[clamp(1.35rem,6vw,2rem)] font-bold leading-tight md:text-4xl">50+</p><p className="mt-1 text-[11px] text-white/70 md:text-sm">тренажёров</p></div>
            </div>
          </div>
          <div className="order-2 mt-4 flex flex-col items-start gap-3 md:order-none md:mt-12 md:flex-row md:flex-wrap md:items-center md:gap-x-7 md:gap-y-3">
            <button type="button" onClick={() => onOpenModal({ topic: 'free_trial' })} className="hero-cta hero-cta-primary">
              <svg className="hero-cta-shape" viewBox="0 0 340 56" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,1 339,1 339,31 315,55 1,55 1,29" vectorEffect="non-scaling-stroke" /></svg>
              <span className="hero-cta-label"><span>{HERO_TEXT.cta} *</span></span>
              <ChevronsRight aria-hidden="true" />
            </button>
            <p className="order-2 whitespace-nowrap text-[clamp(8px,2.9vw,10px)] tracking-[-0.02em] text-white/70 md:order-3 md:basis-full md:whitespace-normal md:text-sm md:tracking-normal">*Первое посещение бесплатно, по предварительной записи.</p>
            <button type="button" onClick={handleScrollToGallery} className="hero-cta hero-cta-secondary hero-gallery-action !hidden order-3 md:!flex md:order-2">
              <svg className="hero-cta-shape" viewBox="0 0 340 56" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,1 339,1 339,31 315,55 1,55 1,29" vectorEffect="non-scaling-stroke" /></svg>
              <span className="hero-cta-label"><span>{HERO_TEXT.galleryCta}</span></span>
              <ChevronDown aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <button type="button" onClick={handleScrollToGallery} className="relative z-10 flex min-h-56 w-full flex-1 flex-col items-start overflow-hidden px-4 pt-6 pb-24 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:px-6 md:hidden">
        <PublicAssetImage src={`${import.meta.env.BASE_URL}sections/hero-functional-mobile.png`} alt="" loading="lazy" sizes="100vw" showPlaceholder={false} pictureClassName="absolute inset-0 block h-full w-full" className="h-full w-full object-cover object-center" />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,#05060a_0%,rgba(5,6,10,0.5)_26%,rgba(5,6,10,0.52)_55%,#05060a_100%)]" aria-hidden="true" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05060a] via-[#05060a]/60 to-transparent" aria-hidden="true" />
        <span className="relative block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">Клуб изнутри</span>
        <span className="relative mt-3 block w-full overflow-hidden text-2xl font-black uppercase leading-[1.05] tracking-tight text-[#fff]"><span className="block w-[142.857%] origin-left scale-x-[0.7]">Больше,<br />чем просто зал</span></span>
        <span className="relative mt-3 flex w-full items-center justify-between gap-3 text-sm font-semibold text-[#a4c7df]">{HERO_TEXT.galleryCta}<ChevronRight className="h-5 w-5" aria-hidden="true" /></span>
      </button>
    </section>
  );
}
