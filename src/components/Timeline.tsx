import { motion, useReducedMotion } from 'motion/react';
import { HISTORICAL_EVENTS, MAJOR_MILESTONES } from '../data/events';
import type { SceneId } from '../types/presentation';

interface TimelineBarProps {
  currentScene: SceneId;
  selectedEventId: string;
  onSelectMilestone: (chapterId: SceneId, eventId: string) => void;
}

export function TimelineBar({
  currentScene,
  selectedEventId,
  onSelectMilestone,
}: TimelineBarProps) {
  const prefersReducedMotion = useReducedMotion();

  const selectedEvent = HISTORICAL_EVENTS.find((e) => e.id === selectedEventId);
  const activeMajorId =
    currentScene === 'c3'
      ? '1944'
      : currentScene === 'c6' || currentScene === 'game' || currentScene === 'ai' || currentScene === 'end'
      ? '02-09'
      : selectedEvent?.majorId ??
        MAJOR_MILESTONES.find((m) => m.chapterId === currentScene)?.id ??
        '1939';

  const activeIdx = Math.max(
    0,
    MAJOR_MILESTONES.findIndex((m) => m.id === activeMajorId)
  );
  const progressRatio = activeIdx / (MAJOR_MILESTONES.length - 1);

  return (
    <nav
      aria-label="Trục thời gian 7 mốc lớn 1939–1945"
      className="w-full px-3 py-1.5"
    >
      <div className="relative mx-auto max-w-[1680px]">
        {/* SVG track with pathLength animation */}
        <svg
          viewBox="0 0 1000 12"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[6%] right-[6%] top-[18px] h-3 w-[88%]"
        >
          <line
            x1="0"
            y1="6"
            x2="1000"
            y2="6"
            stroke="#524838"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <motion.line
            x1="0"
            y1="6"
            x2="1000"
            y2="6"
            stroke="#D8B779"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: progressRatio }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.85,
              ease: 'easeOut',
            }}
          />
        </svg>

        <div className="relative z-10 grid grid-cols-7 gap-1.5">
          {MAJOR_MILESTONES.map((m, idx) => {
            const isActive = m.id === activeMajorId;
            return (
              <motion.button
                key={m.id}
                type="button"
                onClick={() => onSelectMilestone(m.chapterId, m.defaultEventId)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.25,
                  delay: prefersReducedMotion ? 0 : idx * 0.07,
                }}
                aria-current={isActive ? 'step' : undefined}
                className="group flex flex-col items-center text-center focus-visible:outline-none"
              >
                <div className="relative flex h-9 w-9 items-center justify-center">
                  {isActive && (
                    <motion.span
                      layoutId="timeline-active-ring"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full border-2 border-[#D8B779] bg-[#D8B779]/20"
                    />
                  )}
                  <span
                    className={`relative h-3.5 w-3.5 rounded-full border transition ${
                      isActive
                        ? 'border-[#D8B779] bg-[#D8B779]'
                        : 'border-[#524838] bg-[#24211C] group-hover:border-[#D8B779]'
                    }`}
                  />
                </div>
                <span
                  className={`font-mono text-xs font-bold tracking-tight transition sm:text-sm ${
                    isActive
                      ? 'text-[#D8B779]'
                      : 'text-[#F2E4C9]/85 group-hover:text-[#F2E4C9]'
                  }`}
                >
                  {m.label}
                </span>
                <span className="hidden text-[11px] leading-tight text-[#BFB299] md:block">
                  {m.sublabel}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
