import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { photos } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

export default function Gallery() {
  const [open, setOpen] = useState(null);

  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    []
  );

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, step]);

  const btn =
    'absolute grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-void/70 text-ink backdrop-blur transition hover:border-magenta hover:text-magenta';

  return (
    <section id="galeria" className="relative overflow-hidden bg-void py-section">
      <motion.div
        variants={cascade}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-x relative"
      >
        <motion.p variants={riseIn} className="label">
          Galeria
        </motion.p>
        <motion.h2 variants={riseIn} className="display-lg mt-4 max-w-[18ch] text-ink">
          Cada <span className="hot">quadro</span> conta uma história.
        </motion.h2>

        <div className="mt-14 columns-2 gap-4 md:columns-3 md:gap-6 lg:columns-4">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.src}
              type="button"
              variants={riseIn}
              onClick={() => setOpen(i)}
              aria-label={`Ampliar foto: ${photo.alt}`}
              className="group mb-4 block w-full overflow-hidden rounded-2xl border border-white/10 md:mb-6"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                width="900"
                height="1350"
                className="h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
            </motion.button>
          ))}
        </div>
      </motion.div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          className="fixed inset-0 z-[100] grid place-items-center bg-void/95 p-4"
          onClick={() => setOpen(null)}
        >
          <img
            src={photos[open].src}
            alt={photos[open].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full rounded-xl object-contain"
          />
          <button type="button" className={`${btn} right-4 top-4`} onClick={() => setOpen(null)} aria-label="Fechar">
            <X size={22} />
          </button>
          <button
            type="button"
            className={`${btn} left-4 top-1/2 -translate-y-1/2`}
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className={`${btn} right-4 top-1/2 -translate-y-1/2`}
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Próxima foto"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
