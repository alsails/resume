import { useEffect, useState } from "react";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0);
    }

    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  function scrollToPointer(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, position * Math.max(0, maxScroll));
  }

  return (
    <div
      className="scroll-progress"
      role="scrollbar"
      aria-label="Прокрутка страницы"
      aria-controls="page-content"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        scrollToPointer(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) scrollToPointer(event);
      }}
      onKeyDown={(event) => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const positions: Record<string, number> = {
          ArrowDown: window.scrollY + 40,
          ArrowUp: window.scrollY - 40,
          PageDown: window.scrollY + window.innerHeight,
          PageUp: window.scrollY - window.innerHeight,
          Home: 0,
          End: maxScroll,
        };
        if (event.key in positions) {
          event.preventDefault();
          window.scrollTo(0, positions[event.key]);
        }
      }}
    >
      <span className="scroll-progress__fill" style={{ transform: `scaleY(${progress})` }} />
    </div>
  );
}

export default ScrollProgress;
