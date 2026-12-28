import type { MouseEvent } from 'react';
import { CalendarDays, CalendarPlus, CreditCard, House, MapPinned, Phone, UsersRound } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { OpenModalHandler } from '@/types/modal';

const DESKTOP_NAV_ITEMS = [
  { label: 'Главная', to: '/', icon: House },
  { label: 'Расписание', to: '/schedule', icon: CalendarDays },
  { label: 'Тренеры', to: '/trainers', icon: UsersRound },
  { label: 'Абонементы', to: '/memberships', icon: CreditCard },
  { label: 'Контакты', to: '/contacts', icon: MapPinned },
] as const;

interface DesktopScrollNavigationProps {
  isVisible: boolean;
  onHomeNavigation: (event: MouseEvent<HTMLAnchorElement>) => void;
  onOpenModal: OpenModalHandler;
}

export function DesktopScrollNavigation({
  isVisible,
  onHomeNavigation,
  onOpenModal,
}: DesktopScrollNavigationProps) {
  return (
    <nav
      aria-label="Основная навигация"
      inert={!isVisible}
      className={cn(
        'fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-1 rounded-[1.75rem] border border-[#354353] bg-[#171f2a] p-1 transition-[transform,opacity] duration-500 ease-out',
        isVisible ? '-translate-y-0 opacity-100' : 'pointer-events-none -translate-y-8 opacity-0'
      )}
    >
      {DESKTOP_NAV_ITEMS.map(({ icon: Icon, label, to }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={to === '/' ? onHomeNavigation : undefined}
          className={({ isActive }) =>
            cn(
              'flex min-h-14 min-w-[4.75rem] flex-col items-center justify-center gap-1 rounded-[1.25rem] px-2 py-1.5 text-[10px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white xl:min-w-[5.25rem] xl:text-xs',
              isActive ? 'bg-[#345875] text-white' : 'text-[#aebdca] hover:bg-white/[0.07] hover:text-white'
            )
          }
        >
          {({ isActive }) => (
            <>
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.3 : 1.8} />
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
      <span className="mx-1 h-10 w-px bg-white/15" aria-hidden="true" />
      <a
        href="tel:+78443323323"
        className="home-text-link inline-flex items-center gap-2 px-3 text-white xl:px-4"
      >
        <Phone className="h-4 w-4 text-[#f3f4f6]" />
        Позвонить
      </a>
      <button
        type="button"
        onClick={() => onOpenModal()}
        className="home-text-link inline-flex items-center gap-2 px-3 text-white xl:px-4"
      >
        <CalendarPlus className="h-4 w-4 text-[#f3f4f6]" />
        Записаться
      </button>
    </nav>
  );
}
