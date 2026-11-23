import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import VideoCell from './VideoCell';
import { works } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

export default function Work() {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  const arrow =
    'grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-void/60 text-ink backdrop-blur transition hover:border-magenta hover:text-magenta disabled:pointer-events-none disabled:opacity-30';

  return (
    <section id="trabalhos" className="relative overflow-hidden bg-panel py-section">
      <div className="bloom right-[-8%] top-1/4 h-[460px] w-[460px] bg-magenta/12" aria-hidden="true" />

      <motion.div
        variants={cascade}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="relative"
      >
        <div className="container-x flex items-end justify-between gap-6">
          <div>
            <motion.p variants={riseIn} className="label">
              Trabalhos
            </motion.p>
            <motion.h2 variants={riseIn} className="display-lg mt-4 max-w-[18ch] text-ink">
              O corte fala <span className="hot">antes</span> de você.
            </motion.h2>
          </div>

          <div className="hidden gap-3 md:flex">
            <button type="button" className={arrow} onClick={() => scrollByCard(-1)} disabled={edge.start} aria-label="Anterior">
              <ChevronLeft size={22} />
            </button>
            <button type="button" className={arrow} onClick={() => scrollByCard(1)} disabled={edge.end} aria-label="Próximo">
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        <motion.div variants={riseIn} className="mt-14">
          <div
            ref={trackRef}
            onScroll={update}
            tabIndex={0}
            aria-label="Carrossel de trabalhos"
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[max(1.25rem,calc((100vw-1240px)/2+clamp(1.25rem,5vw,4rem)))] pb-6 [scroll-padding-inline:max(1.25rem,calc((100vw-1240px)/2+clamp(1.25rem,5vw,4rem)))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {works.map((work) => (
              <div key={work.id} data-card className="w-[68vw] max-w-[320px] shrink-0 snap-start md:w-[300px]">
                <VideoCell work={work} />
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
