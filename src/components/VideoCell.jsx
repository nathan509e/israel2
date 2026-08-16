import { useEffect, useRef, useState } from 'react';

/**
 * A 9:16 footage cell. The frame stays fixed; only the footage scales on hover.
 * Playback is driven by IntersectionObserver so off-screen video never decodes.
 */
export default function VideoCell({ work, className = '' }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio > 0.35),
      { threshold: [0, 0.35, 0.75] }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible) {
      const play = video.play();
      if (play && typeof play.catch === 'function') play.catch(() => {});
    } else {
      video.pause();
    }
  }, [visible]);

  return (
    <figure ref={ref} className={`group ${className}`}>
      <div className="card-hot aspect-[9/16] w-full">
        <video
          ref={videoRef}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          src={work.src}
          poster={work.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${work.category} — ${work.title}`}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-void via-void/60 to-transparent" />

        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
          <span className="rounded-full bg-hot-pill px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-white">
            {work.category}
          </span>
          <span className="text-[0.8125rem] font-semibold text-white/80">{work.duration}</span>
        </figcaption>
      </div>

      <p className="mt-4 font-body text-[0.9375rem] text-mute">{work.title}</p>
    </figure>
  );
}
