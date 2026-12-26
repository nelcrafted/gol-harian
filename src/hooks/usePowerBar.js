import { useEffect, useState } from "react";

// Nilai bergerak 0 → 100 → 0 selama active bernilai true
export default function usePowerBar(active) {
  const [power, setPower] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame;
    const start = performance.now();
    function tick(now) {
      const t = (Math.max(0, now - start) / 900) % 2;
      setPower((t > 1 ? 2 - t : t) * 100);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return power;
}
