import { useEffect, useRef, useState } from "react";

// A tap's short-lived effect: `trigger()` turns `on` for `ms` (restarting the clock on each tap)
// and bumps `count`, which a component can use as a key to replay an animation
export function useBlip(ms: number) {
  const [on, setOn] = useState(false);
  const [count, setCount] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const trigger = () => {
    setOn(true);
    setCount((n) => n + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), ms);
  };
  return { on, count, trigger };
}
