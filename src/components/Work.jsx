import { motion } from 'framer-motion';
import VideoCell from './VideoCell';
import { works } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

export default function Work() {
  const featured = works.find((w) => w.featured) ?? works[0];
  const rest = works.filter((w) => w !== featured);

  return (
    <section id="trabalhos" className="relative overflow-hidden bg-panel py-section">
      <div className="bloom right-[-8%] top-1/4 h-[460px] w-[460px] bg-magenta/12" aria-hidden="true" />

      <motion.div
        variants={cascade}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-x relative"
      >
        <motion.p variants={riseIn} className="label">
          Trabalhos
        </motion.p>
        <motion.h2 variants={riseIn} className="display-lg mt-4 max-w-[18ch] text-ink">
          O corte fala <span className="hot">antes</span> de você.
        </motion.h2>

        {/* Deliberately uneven — the featured reel carries the weight. */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-[1.45fr_1fr] md:gap-10">
          <motion.div variants={riseIn}>
            <VideoCell work={featured} />
          </motion.div>

          <div className="flex flex-col gap-10 md:pt-24">
            {rest.map((work) => (
              <motion.div key={work.id} variants={riseIn}>
                <VideoCell work={work} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
