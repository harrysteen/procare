"use client";

import { useEffect, useRef, useState } from "react";

export default function Counter({ to, suffix, duration = 2000 }: { to: number; suffix: string; duration?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          setValue(Math.round(to * p));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <div className="counter-number" ref={ref}>
      <span className="counter-prefix" />
      <span className="counter-value">{value}</span>
      <span className="counter-suffix">{suffix}</span>
    </div>
  );
}
