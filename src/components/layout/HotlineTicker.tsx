import React, { useLayoutEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import { Link } from 'react-router';
import { emergencyHotlines, isPlaceholder, telHref } from '../../data/hotlines';

// Scroll speed of the ticker, in pixels per second.
const SPEED = 40;

const hotlines = emergencyHotlines
  .map(h => ({ ...h, numbers: h.numbers.filter(n => !isPlaceholder(n)) }))
  .filter(h => h.numbers.length > 0);

const HotlineList: React.FC<{ hidden?: boolean }> = ({ hidden }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {hotlines.map(h => (
      <li
        key={h.name}
        className="inline-flex items-center gap-1.5 whitespace-nowrap pr-6"
      >
        <h.icon className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="opacity-90">{h.name}:</span>
        {h.numbers.map((n, i) => (
          <React.Fragment key={n}>
            {i > 0 && <span className="opacity-60">/</span>}
            <a
              href={telHref(n)}
              tabIndex={hidden ? -1 : undefined}
              className="font-semibold hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {n}
            </a>
          </React.Fragment>
        ))}
      </li>
    ))}
  </ul>
);

/**
 * Emergency hotlines in the top bar. When they don't fit on one line, the
 * list scrolls sideways in a loop (paused on hover or
 * keyboard focus).
 */
const HotlineTicker: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [overflowWidth, setOverflowWidth] = useState<number | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const list = listRef.current;
    if (!container || !list) return;
    const measure = () => {
      const listWidth = list.scrollWidth;
      setOverflowWidth(listWidth > container.clientWidth ? listWidth : null);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const scrolling = overflowWidth !== null;

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <Link
        to="/hotlines"
        className="inline-flex shrink-0 items-center gap-1 rounded bg-white px-1.5 py-0.5 font-bold uppercase tracking-wide text-red-700 hover:bg-red-50"
      >
        <Phone className="h-3 w-3" aria-hidden="true" />
        <span className="hidden sm:inline">Emergency</span>
        <span className="sm:hidden">SOS</span>
      </Link>
      <div
        ref={containerRef}
        className="group relative min-w-0 flex-1 overflow-hidden"
        aria-label="Emergency hotlines"
        role="region"
      >
        <div
          className={
            scrolling
              ? 'flex w-max animate-[marquee_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]'
              : 'flex w-max'
          }
          style={
            scrolling
              ? { animationDuration: `${overflowWidth / SPEED}s` }
              : undefined
          }
        >
          <div ref={listRef} className="flex shrink-0">
            <HotlineList />
          </div>
          {scrolling && (
            <div className="flex shrink-0">
              <HotlineList hidden />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotlineTicker;
