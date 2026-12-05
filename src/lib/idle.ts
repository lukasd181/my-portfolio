// Loads and starts an effect once the browser is idle after the page appears, so its code,
// shader compiles and noise generation stay out of the first render and hydration.
// `mount` resolves to a cleanup function (or nothing); the returned function cancels or cleans up.
export function mountWhenIdle(mount: () => Promise<(() => void) | undefined>) {
  let cancelled = false;
  let unmount: (() => void) | undefined;
  const start = () => {
    mount().then((stop) => {
      if (cancelled) stop?.();
      else unmount = stop;
    });
  };
  // Safari has no requestIdleCallback; a short timeout is close enough there.
  const idle = "requestIdleCallback" in window;
  const id = idle ? requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 300);
  return () => {
    cancelled = true;
    if (idle) cancelIdleCallback(id);
    else clearTimeout(id);
    unmount?.();
  };
}
