import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HERO_SCHEDULE_ROWS } from '@/features/group-trainings/model/constants';
import type { GroupDirection } from '@/content/groupDirections';
import type { GroupSession } from '@/types/modal';

interface GroupSchedulePreviewProps {
  openDirectionDetails: (direction: GroupDirection, session: GroupSession) => void;
}

// Keeps the day toggles and lesson columns aligned at every screen width.
export function GroupSchedulePreview({ openDirectionDetails }: GroupSchedulePreviewProps) {
  const [selectedDayId, setSelectedDayId] = useState(HERO_SCHEDULE_ROWS[0].id);
  const selectedDay = HERO_SCHEDULE_ROWS.find((day) => day.id === selectedDayId) ?? HERO_SCHEDULE_ROWS[0];
  const dayNames = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

  return (
    <div className="relative">
      <div className="relative">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl"><span>Расписание занятий</span></h2>
        <p className="mt-3 text-sm text-white/65">Выберите день, чтобы посмотреть время занятий и тренеров.</p>

        <div className="mt-6 max-w-4xl md:mt-8">
          <div className="grid grid-cols-7 gap-1 md:gap-2" role="group" aria-label="Дни недели">
            {HERO_SCHEDULE_ROWS.map((day) => (
              <button
                key={day.id}
                type="button"
                onClick={() => setSelectedDayId(day.id)}
                aria-pressed={day.id === selectedDayId}
                className={cn('min-h-11 rounded-md border text-xs font-medium transition-colors md:min-h-14 md:text-sm', day.id === selectedDayId ? 'border-transparent bg-[#23425e] text-white' : 'border-[#27313d] bg-[#171f2a] text-white/70')}
              >
                {day.day}
              </button>
            ))}
          </div>
          <div className="mt-6 flex items-baseline justify-between gap-3 border-b border-white/15 pb-3">
            <h3 className="text-lg font-semibold text-white">{dayNames[HERO_SCHEDULE_ROWS.indexOf(selectedDay)]}</h3>
            <span className="text-xs text-white/60">Занятий: {selectedDay.rows.length}</span>
          </div>
          <div className="divide-y divide-white/10 border-b border-white/15">
            {selectedDay.rows.length === 0 ? <p className="py-5 text-sm text-white/60">На этот день занятий нет.</p> : null}
            {selectedDay.rows.map((row) => {
              const matchesDirection = row.displayText === row.direction.text;
              return (
                <div key={row.id} className="flex min-h-16 items-center gap-3 py-3 md:min-h-20 md:gap-6">
                  <span className="w-20 shrink-0 text-xs tabular-nums text-white/70 md:w-28 md:text-sm">{row.time}</span>
                  {matchesDirection ? (
                    <button type="button" onClick={() => openDirectionDetails(row.direction, { day: dayNames[HERO_SCHEDULE_ROWS.indexOf(selectedDay)], time: row.time, trainer: row.displayTrainer ?? row.direction.trainer })} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 text-left">
                      <span className="min-w-0 flex-1"><span className="block text-sm font-semibold leading-snug text-white">{row.displayText}</span>{row.displayTrainer ? <span className="mt-1 block text-xs text-white/60">{row.displayTrainer}</span> : null}</span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
                    </button>
                  ) : (
                    <div className="min-w-0 flex-1"><p className="text-sm font-semibold leading-snug text-white">{row.displayText}</p>{row.displayTrainer ? <p className="mt-1 text-xs text-white/60">{row.displayTrainer}</p> : null}</div>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-white/60">* Групповые занятия оплачиваются отдельно.</p>
        </div>

      </div>
    </div>
  );
}
