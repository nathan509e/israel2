import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Scissors,
  Stethoscope,
  UserRound,
} from 'lucide-react';
import VideoCell from './VideoCell';
import { works, workNiches } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

const nicheIcons = {
  all: LayoutGrid,
  medical: Stethoscope,
  person: UserRound,
  barber: Scissors,
  company: Building2,
  event: CalendarDays,
};

export default function Work() {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [niche, setNiche] = useState(null);

  // Nichos sem nenhum vídeo não aparecem no filtro.
  const niches = workNiches.filter(
    (n) => n.category === null || works.some((w) => w.category === n.category)
  );
  const visibleWorks = niche === null ? works : works.filter((w) => w.category === niche);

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

  // Ao trocar de nicho o carrossel volta ao começo.
  useEffect(() => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: 0 });
    update();
  }, [niche, update]);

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

        <motion.div variants={riseIn} className="container-x mt-12">
          <div
            role="tablist"
            aria-label="Filtrar por nicho"
            className="mx-auto flex max-w-md flex-col gap-2 md:max-w-none md:flex-row md:flex-wrap md:justify-center"
          >
            {niches.map((n) => {
              const Icon = nicheIcons[n.icon];
              const active = niche === n.category;
              return (
                <button
                  key={n.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setNiche(n.category)}
                  className={`flex min-h-[52px] items-center justify-center gap-3 rounded-2xl border px-6 text-[0.8125rem] font-bold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'border-glow bg-crimson/10 text-ink'
                      : 'border-transparent text-mute hover:text-ink'
                  }`}
                >
                  <Icon size={20} strokeWidth={1.75} />
                  {n.label}
                  {active && <Check size={18} className="text-crimson" />}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div variants={riseIn} className="mt-10">
          <div
            ref={trackRef}
            onScroll={update}
            tabIndex={0}
            aria-label="Carrossel de trabalhos"
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[max(1.25rem,calc((100vw-1240px)/2+clamp(1.25rem,5vw,4rem)))] pb-6 [scroll-padding-inline:max(1.25rem,calc((100vw-1240px)/2+clamp(1.25rem,5vw,4rem)))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {visibleWorks.map((work) => (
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
