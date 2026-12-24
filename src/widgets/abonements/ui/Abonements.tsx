import { useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ChevronsRight } from 'lucide-react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { memberships, type MembershipPlan } from '@/content/memberships';
import { BalancedHeading } from '@/components/typography/BalancedHeading';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import type { OpenModalHandler } from '@/types/modal';

const ABONEMENTS_TEXT = {
  heroTitle: 'Абонементы',
  heroSubtitle:
    'Форматы посещения под быстрый старт, стабильный тренировочный ритм и долгий системный прогресс. Сравните условия и выберите удобный режим занятий.',
  heroPrimaryCta: 'Я знаю что мне нужно',
  heroSecondaryCta: 'Показать все абонементы',
  heroScrollHintAria: 'Прокрутить к списку абонементов',
  sectionTitle: '',
  sectionTitleAccent: 'Абонементы',
  sectionSubtitle: 'Выберите формат посещения под ваш график, цель и темп тренировок.',
  cta: 'Приобрести абонемент',
  prevAria: 'Предыдущий абонемент',
  nextAria: 'Следующий абонемент',
  selectAriaPrefix: 'Выбрать абонемент',
} as const;

interface AbonementsProps {
  onOpenModal: OpenModalHandler;
}

// Presents all membership plans together so visitors can compare terms without a carousel.
export default function Abonements({ onOpenModal }: AbonementsProps) {
  const clubCardImage = `${import.meta.env.BASE_URL}mainhero/card`;
  const [selectedMembership, setSelectedMembership] = useState<MembershipPlan | null>(null);
  const detailsTriggerRef = useRef<HTMLButtonElement | null>(null);
  const bookingFromDetailsRef = useRef(false);
  const annualMembership = memberships.find((membership) => membership.topicValue === 'sub_12m');

  return (
    <div className="club-page relative overflow-x-clip">
      <header className="club-page-hero">
        <div className="club-page-header memberships-page-header mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BalancedHeading as="h1" className="club-page-title"><span>{ABONEMENTS_TEXT.heroTitle}</span></BalancedHeading>
          <p className="mt-2 text-sm text-white/65 md:hidden">Выберите удобный формат</p>
        </div>
      </header>

      <section id="subscriptions" aria-label="Список абонементов" className="scroll-mt-28 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="md:hidden">
            {annualMembership ? (
              <button type="button" onClick={(event) => { detailsTriggerRef.current = event.currentTarget; setSelectedMembership(annualMembership); }} aria-haspopup="dialog" className="flex min-h-24 w-full items-center justify-between gap-4 rounded-lg bg-[#23425e] p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <span><span className="block text-xs font-semibold uppercase tracking-wide text-white/75">{annualMembership.title}</span><span className="mt-2 block text-2xl font-bold tabular-nums text-white">{annualMembership.price}</span></span>
                <span className="shrink-0 text-right"><span className="block text-xs text-white/70">{annualMembership.label}</span><span className="mt-4 block text-xs font-semibold text-white">Подробнее</span></span>
              </button>
            ) : null}
            <h2 className="mt-6 text-lg font-semibold text-white">Другие варианты</h2>
            <div className="mt-2 divide-y divide-white/15 border-b border-white/15">
              {memberships.filter((membership) => membership.topicValue !== 'sub_12m').map((membership) => (
                <button key={membership.id} type="button" onClick={(event) => { detailsTriggerRef.current = event.currentTarget; setSelectedMembership(membership); }} aria-haspopup="dialog" className="flex min-h-20 w-full items-center gap-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-white">{membership.title}</span><span className="mt-1 block text-xs leading-relaxed text-white/65">{membership.modes.find((mode) => mode.startsWith('Заморозка') || mode.startsWith('Время посещения:')) ?? membership.note}</span></span>
                  <span className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums text-white">{membership.price}</span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-white/60" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
              {memberships.map((abonement) => (
                <article key={abonement.id} className="grid gap-y-4 py-6 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-start md:gap-x-10 md:gap-y-0 md:py-8">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5 md:contents">
                    <div className="min-w-0">
                      <h2 className="text-xl font-semibold leading-tight text-white md:text-2xl">{abonement.title}</h2>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">{abonement.note}</p>
                    </div>
                    <p className="whitespace-nowrap text-xl font-semibold tabular-nums tracking-tight text-white md:text-3xl">{abonement.price}</p>
                  </div>
                  <div className={abonement.modes.length > 0 ? 'membership-actions relative md:contents' : 'md:contents'}>
                    <button type="button" onClick={() => onOpenModal({ topic: abonement.topicValue, membershipId: abonement.id })} className="hero-cta hero-cta-primary membership-purchase-action">
                      <svg className="hero-cta-shape" viewBox="0 0 180 44" preserveAspectRatio="none" aria-hidden="true"><polygon points="20,1 179,1 179,23 159,43 1,43 1,21" vectorEffect="non-scaling-stroke" /></svg>
                      <span className="hero-cta-label"><span>Приобрести</span></span>
                      <ChevronsRight aria-hidden="true" />
                    </button>
                  {abonement.modes.length > 0 ? (
                    <details className="md:col-span-3 md:mt-3">
                      <summary className="home-text-link flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 whitespace-nowrap text-sm text-white/80 [&::-webkit-details-marker]:hidden">
                        Условия абонемента<ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </summary>
                      <ul className="grid list-disc gap-x-10 gap-y-2 pl-5 pt-3 text-sm leading-relaxed text-white/70 md:grid-cols-2">
                        {abonement.modes.map((mode) => <li key={mode}>{mode}</li>)}
                      </ul>
                    </details>
                  ) : null}
                  </div>
                </article>
              ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/65">* Студентам и людям серебряного возраста — скидка 15%.</p>
          <button type="button" onClick={() => onOpenModal({ topic: 'membership' })} className="hero-cta hero-cta-primary mt-7">
            <svg className="hero-cta-shape" viewBox="0 0 340 56" preserveAspectRatio="none" aria-hidden="true"><polygon points="28,1 339,1 339,31 315,55 1,55 1,29" vectorEffect="non-scaling-stroke" /></svg>
            <span className="hero-cta-label"><span>Помочь с выбором</span></span>
            <ChevronsRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <Dialog open={selectedMembership !== null} onOpenChange={(open) => { if (!open) setSelectedMembership(null); }}>
        <DialogContent showCloseButton={false} onCloseAutoFocus={(event) => { event.preventDefault(); if (!bookingFromDetailsRef.current) detailsTriggerRef.current?.focus({ preventScroll: true }); bookingFromDetailsRef.current = false; }} className="direction-details-modal flex max-h-[calc(100dvh-3rem)] w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden rounded-[6px] p-0 sm:max-w-2xl">
          <div className="flex shrink-0 items-start justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
            <DialogTitle className="min-w-0 pt-1 text-[1.65rem] font-semibold leading-[1.15] text-white">{selectedMembership?.title}</DialogTitle>
            <DialogClose className="home-text-link inline-flex min-h-11 shrink-0 items-center text-sm text-white/65">Закрыть</DialogClose>
          </div>
          <DialogDescription className="sr-only">Стоимость и условия выбранного абонемента.</DialogDescription>
          {selectedMembership ? (
            <>
              <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-8" tabIndex={0} role="region" aria-label={`Условия: ${selectedMembership.title}`}>
                <p className="text-2xl font-bold tabular-nums text-white">{selectedMembership.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/75">{selectedMembership.note}</p>
                {selectedMembership.modes.length > 0 ? <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/70">{selectedMembership.modes.map((mode) => <li key={mode}>{mode}</li>)}</ul> : null}
              </div>
              <div className="shrink-0 border-t border-white/15 px-5 py-4 sm:px-8 sm:py-5">
                <DialogClose asChild>
                  <button type="button" onClick={() => { bookingFromDetailsRef.current = true; onOpenModal({ topic: selectedMembership.topicValue, membershipId: selectedMembership.id }); }} className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#23425e] px-6 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto">Приобрести</button>
                </DialogClose>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AccordionPrimitive.Root type="single" collapsible>
            <AccordionPrimitive.Item value="club-card">
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="home-text-link group flex min-h-16 w-full items-center justify-between gap-3 py-5 text-left text-lg font-semibold text-white md:justify-start md:text-2xl">
                  Информация о клубной карте
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
                <div className="grid items-center gap-6 pb-6 pt-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12">
                  <picture className="block w-full max-w-md">
                    <source type="image/avif" srcSet={`${clubCardImage}-w480.avif 480w, ${clubCardImage}-w768.avif 768w, ${clubCardImage}-w1024.avif 1024w, ${clubCardImage}.avif 1536w`} sizes="(min-width: 640px) 448px, 100vw" />
                    <source type="image/webp" srcSet={`${clubCardImage}-w480.webp 480w, ${clubCardImage}-w768.webp 768w, ${clubCardImage}-w1024.webp 1024w, ${clubCardImage}.webp 1536w`} sizes="(min-width: 640px) 448px, 100vw" />
                    <img src={`${clubCardImage}.webp`} alt="Клубная карта UltraPro Gym & Fitness" width={1536} height={1024} loading="lazy" decoding="async" className="h-auto w-full object-contain" />
                  </picture>
                  <div className="max-w-lg space-y-3 text-sm leading-relaxed text-white/70 md:text-base">
                    <p>Карта является вашим пропуском в фитнес-клуб UltraPro. Берите её с собой при каждом визите. В случае утери или повреждения обратитесь к администратору на ресепшене для восстановления и повторной активации доступа.</p>
                    <p>Стоимость восстановления карты после утери — 500 рублей.</p>
                  </div>
                </div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          </AccordionPrimitive.Root>
        </div>
      </section>
    </div>
  );
}
