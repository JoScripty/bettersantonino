import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import { Link } from 'react-router';
import { emergencyHotlines, isPlaceholder, telHref } from '../../data/hotlines';

// Scroll speed of the ticker, in pixels per second.
const SPEED = 40;
// How long the ticker waits after someone scrolls it before moving again.
const RESUME_DELAY_MS = 2000;
// A mouse drag shorter than this still counts as a click.
const DRAG_THRESHOLD_PX = 5;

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
              draggable={false}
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
 * list scrolls sideways in a loop. People can also scroll it themselves
 * (mouse wheel, trackpad, touch, or dragging with the mouse); the loop pauses
 * on hover, keyboard focus, and for a moment after they scroll.
 */
const HotlineTicker: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [looping, setLooping] = useState(false);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const list = listRef.current;
    if (!container || !list) return;
    const measure = () => setLooping(list.scrollWidth > container.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const list = listRef.current;
    if (!looping || !container || !list) return;

    // The list is rendered twice, so jumping by one copy's width is seamless.
    const period = () => list.scrollWidth;
    const wrap = (x: number) => {
      const p = period();
      return ((x % p) + p) % p;
    };

    let pos = container.scrollLeft;
    let hovered = false;
    let resumeAt = 0;
    let frame = 0;
    let last = performance.now();
    let drag: { startX: number; startPos: number; moved: boolean } | null =
      null;

    const setPos = (x: number) => {
      pos = wrap(x);
      container.scrollLeft = pos;
    };
    const holdForUser = () => {
      resumeAt = performance.now() + RESUME_DELAY_MS;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      const paused =
        hovered ||
        drag !== null ||
        now < resumeAt ||
        container.contains(document.activeElement);
      if (!paused) setPos(pos + SPEED * dt);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Scrolling by touch or trackpad moves scrollLeft directly; follow it.
    // At either end of the strip, jump by one copy so it never runs out.
    const onScroll = () => {
      let x = container.scrollLeft;
      if (Math.abs(x - pos) < 1) return;
      holdForUser();
      if (x <= 0) x += period();
      else if (x >= period()) x -= period();
      pos = x;
      if (x !== container.scrollLeft) container.scrollLeft = x;
    };
    // Let an ordinary vertical mouse wheel scroll the strip sideways.
    const onWheel = (e: WheelEvent) => {
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!delta) return;
      e.preventDefault();
      holdForUser();
      setPos(pos + delta);
    };
    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovered = true;
    };
    const onPointerLeave = () => {
      hovered = false;
    };
    // Touch already scrolls natively; add click-and-drag for mice.
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { startX: e.clientX, startPos: pos, moved: false };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      if (!drag.moved) {
        drag.moved = true;
        container.setPointerCapture(e.pointerId);
        container.style.cursor = 'grabbing';
      }
      setPos(drag.startPos - dx);
    };
    const onPointerUp = () => {
      if (drag?.moved) holdForUser();
      container.style.cursor = '';
      // Keep the flag until the click that follows this pointerup.
      window.setTimeout(() => (drag = null));
    };
    // A drag should not also open the number under the pointer.
    const onClick = (e: MouseEvent) => {
      if (drag?.moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);
    container.addEventListener('click', onClick, true);
    return () => {
      cancelAnimationFrame(frame);
      container.removeEventListener('scroll', onScroll);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('click', onClick, true);
    };
  }, [looping]);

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
        className={
          looping
            ? 'min-w-0 flex-1 cursor-grab select-none overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            : 'min-w-0 flex-1 overflow-hidden'
        }
        aria-label="Emergency hotlines"
        role="region"
      >
        <div className="flex w-max">
          <div ref={listRef} className="flex shrink-0">
            <HotlineList />
          </div>
          {looping && (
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
