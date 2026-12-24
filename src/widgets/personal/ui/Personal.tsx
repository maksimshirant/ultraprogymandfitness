
import { useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ChevronUp, ChevronsRight } from 'lucide-react';
import PublicAssetImage from '@/components/PublicAssetImage';
import { trainerCategories, trainers, type TrainerCategory, type TrainerProfile } from '@/content/trainers';
import { BalancedHeading } from '@/components/typography/BalancedHeading';
import { cn } from '@/lib/utils';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import type { OpenModalHandler } from '@/types/modal';

interface PersonalProps {
  onOpenModal: OpenModalHandler;
}

const PERSONAL_TEXT = {
  heroTitle: 'Тренеры',
  heroAccent: 'Ultra Pro',
  heroSubtitle:
    'Команда специалистов по силовому тренингу, восстановлению и единоборствам. Подберите тренера под цель, уровень подготовки и удобный формат занятий.',
  heroPrimaryCta: 'Я выбрал тренера',
  heroSecondaryCta: 'Выбрать тренера',
  heroScrollHintAria: 'Прокрутить к списку тренеров',
  sectionTitle: 'Наши',
  sectionTitleAccent: 'тренеры',
  sectionSubtitle: 'Выберите специалиста по направлению и запишитесь на персональную тренировку.',
  showMore: 'Подробнее о тренере',
  showLess: 'Скрыть',
  cta: 'Записаться на тренировку',
  prevAria: 'Предыдущий тренер',
  nextAria: 'Следующий тренер',
  selectAriaPrefix: 'Выбрать тренера',
  selectCategoryAria: 'Выбрать категорию тренеров',
} as const;

const CLUB_LOGO_SRC = `${import.meta.env.BASE_URL}logo.webp`;

// Formats existing qualifications as plain text, retaining specialization labels.
function renderAchievement(achievement: string, index: number) {
  const trimmedAchievement = achievement.trim();
  return (
    <li key={index} className={cn(
      'text-sm leading-relaxed text-white/70',
      trimmedAchievement.startsWith('-') && 'pl-4',
      trimmedAchievement.endsWith(':') && 'pt-2 font-semibold text-white',
    )}>{achievement}</li>
  );
}

// Keeps the team photos, booking actions and expandable qualifications in a readable catalog.
export default function Personal({ onOpenModal }: PersonalProps) {
  const [activeCategory, setActiveCategory] = useState<TrainerCategory>('personal');
  const [expandedTrainerId, setExpandedTrainerId] = useState<number | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProfile | null>(null);
  const infoTriggerRef = useRef<HTMLButtonElement | null>(null);
  const bookingFromInfoRef = useRef(false);
  const filteredTrainers = useMemo(
    () => trainers.filter((trainer) => trainer.category === activeCategory),
    [activeCategory]
  );

  // Resets the open biography when switching between the existing trainer categories.
  const selectCategory = (category: TrainerCategory) => {
    setExpandedTrainerId(null);
    setActiveCategory(category);
  };

  // Moves directly to the team while respecting reduced-motion preferences.
  const scrollToTrainers = () => {
    document.getElementById('trainers')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  // Keeps the name and actions on the photo while details fade into its upper area.
  const renderTrainerCard = (trainer: TrainerProfile) => {
    const isExpanded = expandedTrainerId === trainer.id;
    return (
      <article key={trainer.id} data-expanded={isExpanded} className="trainer-photo-card relative aspect-[3/4] min-w-0 self-start overflow-hidden rounded-sm bg-[#101114]">
        {trainer.image ? (
          <PublicAssetImage src={trainer.image} alt={trainer.name} loading="lazy" fetchPriority="low"
            sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw" variantSuffix="preview" deferUntilVisible
            pictureClassName="absolute inset-0 block h-full w-full"
            className={cn('h-full w-full object-cover object-top', trainer.imageClassName)} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-10">
            <img src={CLUB_LOGO_SRC} alt="Логотип Ultra Pro Gym & Fitness" loading="lazy" decoding="async" className="h-auto w-full max-w-48 object-contain brightness-0 invert opacity-70" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(0,0,0,0.65)_62%,rgba(0,0,0,0.95)_100%)]" aria-hidden="true" />
        <div className="trainer-photo-details-shade pointer-events-none absolute inset-0 bg-[#08090c]/95" aria-hidden="true" />
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
          <div id={`trainer-details-${trainer.id}`} className="trainer-photo-details" aria-hidden={!isExpanded} inert={!isExpanded}>
            <div className="trainer-photo-details-scroll h-full min-h-0 overflow-y-auto overscroll-contain pr-2" tabIndex={isExpanded ? 0 : -1} role="region" aria-label={`О тренере ${trainer.name}`}>
              <p className="text-sm leading-relaxed text-white/85">{trainer.summary}</p>
              <h4 className="mb-3 mt-5 text-sm font-semibold text-white">Образование и квалификация</h4>
              <ul className="space-y-3">
                {trainer.achievements.map((achievement, index) => renderAchievement(achievement, index))}
              </ul>
            </div>
          </div>
          <div className="relative shrink-0">
            {trainer.role ? <p className="mb-2 text-xs font-medium text-white/80">{trainer.role}</p> : null}
            <h3 className="text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl">{trainer.name}</h3>
            <p className="mt-2 text-sm text-white/75">{trainer.experience}</p>
            <div className="mt-4 flex items-center gap-3">
              <button type="button" onClick={() => onOpenModal({ topic: 'personal', trainer: trainer.name })} className="hero-cta hero-cta-primary">
                <svg className="hero-cta-shape" viewBox="0 0 132 44" preserveAspectRatio="none" aria-hidden="true"><polygon points="20,1 131,1 131,23 111,43 1,43 1,21" vectorEffect="non-scaling-stroke" /></svg>
                <span className="hero-cta-label"><span>Записаться</span></span>
                <ChevronsRight aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setExpandedTrainerId((prev) => prev === trainer.id ? null : trainer.id)}
                aria-expanded={isExpanded} aria-controls={`trainer-details-${trainer.id}`}
                aria-label={`${isExpanded ? 'Скрыть информацию о тренере' : PERSONAL_TEXT.showMore} ${trainer.name}`}
                className="home-text-link inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-white">
                {isExpanded ? PERSONAL_TEXT.showLess : 'Подробнее'}
                {isExpanded ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="club-page relative overflow-x-clip">
      <header className="club-page-hero">
        <div className="club-page-header trainers-page-header mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BalancedHeading as="h1" className="club-page-title"><span>{PERSONAL_TEXT.heroTitle}</span></BalancedHeading>
          <p className="mt-2 text-sm text-white/65 md:hidden">Выберите своего специалиста</p>
          <p className="mt-2 text-xs leading-relaxed text-white/60 md:hidden">* Запись на индивидуальную тренировку необходимо производить заранее. Индивидуальные тренировки оплачиваются отдельно.</p>
          <p className="mt-6 hidden max-w-2xl text-base leading-relaxed text-white/75 md:block md:text-lg">{PERSONAL_TEXT.heroSubtitle}</p>
          <div className="mt-7 hidden flex-col gap-3 md:flex md:flex-row md:flex-wrap md:gap-4">
            <button type="button" onClick={() => onOpenModal({ topic: 'personal' })} className="hero-cta hero-cta-primary">
              <svg className="hero-cta-shape" viewBox="0 0 340 56" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,1 339,1 339,31 315,55 1,55 1,29" vectorEffect="non-scaling-stroke" /></svg>
              <span className="hero-cta-label"><span>{PERSONAL_TEXT.cta}</span></span>
              <ChevronsRight aria-hidden="true" />
            </button>
            <button type="button" onClick={scrollToTrainers} className="hero-cta hero-cta-secondary">
              <svg className="hero-cta-shape" viewBox="0 0 340 56" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,1 339,1 339,31 315,55 1,55 1,29" vectorEffect="non-scaling-stroke" /></svg>
              <span className="hero-cta-label"><span>{PERSONAL_TEXT.heroSecondaryCta}</span></span>
              <ChevronsRight aria-hidden="true" />
            </button>
          </div>
          <p className="mt-5 hidden max-w-2xl text-sm leading-relaxed text-white/60 md:block">* Запись на индивидуальную тренировку необходимо производить заранее. Индивидуальные тренировки оплачиваются отдельно.</p>
        </div>
      </header>

      <section id="trainers" className="scroll-mt-28 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-[#354353] bg-[#171f2a] p-1 md:flex md:flex-wrap md:gap-x-6 md:gap-y-2 md:rounded-none md:border-0 md:border-b md:border-white/15 md:bg-transparent md:p-0" role="group" aria-label="Категории тренеров">
            {trainerCategories.map((category) => (
              <button key={category.id} type="button" onClick={() => selectCategory(category.id)} aria-pressed={category.id === activeCategory} aria-label={category.label}
                className={cn('home-text-link min-h-12 rounded-md border-b-2 py-3 text-center text-sm font-medium md:rounded-none md:bg-transparent md:text-left md:text-base',
                  category.id === activeCategory ? 'border-transparent bg-[#23425e] text-white md:border-white' : 'border-transparent text-white/60')}>
                <span className="md:hidden">{category.id === 'personal' ? 'Персональные' : 'Групповые'}</span>
                <span className="hidden md:inline">{category.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 divide-y divide-white/15 border-y border-white/15 md:hidden">
            {filteredTrainers.map((trainer) => (
                <article key={trainer.id}>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => onOpenModal({ topic: 'personal', trainer: trainer.name })} aria-label={`Записаться к тренеру ${trainer.name}`} className="flex min-h-24 min-w-0 flex-1 items-center gap-3 py-3 text-left">
                      <span className="h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-[#171f2a]">
                        {trainer.image ? <PublicAssetImage src={trainer.image} alt="" loading="lazy" variantSuffix="preview" sizes="64px" pictureClassName="block h-full w-full" className={cn('h-full w-full object-cover object-top', trainer.imageClassName)} /> : <img src={CLUB_LOGO_SRC} alt="" className="h-full w-full object-contain p-2 brightness-0 invert" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-snug text-white">{trainer.name}</span>
                        <span className="mt-1 block text-xs leading-snug text-[#a4c7df]">{trainer.role ? `${trainer.role} · ` : ''}{trainer.experience}</span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-white/65">{trainer.summary}</span>
                        <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#a4c7df]">Записаться <ChevronRight className="h-3 w-3" aria-hidden="true" /></span>
                      </span>
                    </button>
                    <button type="button" onClick={(event) => { infoTriggerRef.current = event.currentTarget; setSelectedTrainer(trainer); }} aria-haspopup="dialog" aria-label={`Информация о тренере ${trainer.name}`} className="inline-flex min-h-11 shrink-0 items-center gap-1 px-2 text-xs font-medium text-[#a4c7df]">
                      О тренере
                    </button>
                  </div>
                </article>
            ))}
          </div>
          <div className="mt-8 hidden grid-cols-1 gap-x-7 gap-y-12 md:grid md:grid-cols-2 xl:grid-cols-3 xl:gap-x-10">
            {filteredTrainers.map((trainer) => renderTrainerCard(trainer))}
          </div>
        </div>
      </section>
      <Dialog open={selectedTrainer !== null} onOpenChange={(open) => { if (!open) setSelectedTrainer(null); }}>
        <DialogContent showCloseButton={false} onCloseAutoFocus={(event) => { event.preventDefault(); if (!bookingFromInfoRef.current) infoTriggerRef.current?.focus({ preventScroll: true }); bookingFromInfoRef.current = false; }} className="direction-details-modal flex max-h-[calc(100dvh-3rem)] w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden rounded-[6px] p-0 sm:max-w-2xl">
          <div className="flex shrink-0 items-start justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
            <DialogTitle className="min-w-0 pt-1 text-[1.65rem] font-semibold leading-[1.15] text-white">{selectedTrainer?.name}</DialogTitle>
            <DialogClose className="home-text-link inline-flex min-h-11 shrink-0 items-center text-sm text-white/65">Закрыть</DialogClose>
          </div>
          <DialogDescription className="sr-only">Информация о тренере и его квалификации.</DialogDescription>
          {selectedTrainer ? (
            <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-8" tabIndex={0} role="region" aria-label={`Информация о тренере ${selectedTrainer.name}`}>
              <div className="flex items-start gap-4">
                <div className="h-36 w-28 shrink-0 overflow-hidden rounded-sm bg-[#171f2a]">
                  {selectedTrainer.image ? (
                    <PublicAssetImage src={selectedTrainer.image} alt={selectedTrainer.name} variantSuffix="preview" sizes="112px" pictureClassName="block h-full w-full" className={cn('h-full w-full object-cover object-top', selectedTrainer.imageClassName)} />
                  ) : (
                    <img src={CLUB_LOGO_SRC} alt="Логотип Ultra Pro Gym & Fitness" className="h-full w-full object-contain p-4 brightness-0 invert" />
                  )}
                </div>
                <div className="min-w-0">
                  {selectedTrainer.role ? <p className="text-sm font-medium text-white">{selectedTrainer.role}</p> : null}
                  <p className="mt-1 text-sm text-white/70">{selectedTrainer.experience}</p>
                  <p className="mt-4 text-sm leading-relaxed text-white/85">{selectedTrainer.summary}</p>
                </div>
              </div>
              <h4 className="mb-3 mt-6 text-sm font-semibold text-white">Образование и квалификация</h4>
              <ul className="space-y-3">{selectedTrainer.achievements.map((achievement, index) => renderAchievement(achievement, index))}</ul>
            </div>
          ) : null}
          {selectedTrainer ? (
            <div className="shrink-0 border-t border-white/15 px-5 py-4 sm:px-8 sm:py-5">
              <DialogClose asChild>
                <button type="button" onClick={() => { bookingFromInfoRef.current = true; onOpenModal({ topic: 'personal', trainer: selectedTrainer.name }); }} className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#23425e] px-6 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto">
                  Записаться
                </button>
              </DialogClose>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
