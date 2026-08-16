import { motion } from 'framer-motion';
import { painPoints, whatsappUrl } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

/** Splits a sentence so the marked fragment renders in the hot gradient. */
function Highlighted({ text, hot }) {
  const at = text.indexOf(hot);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="hot font-bold">{hot}</span>
      {text.slice(at + hot.length)}
    </>
  );
}

export default function PainPoints() {
  return (
    <section className="relative overflow-hidden py-section">
      <div className="bloom left-[-10%] top-1/3 h-[420px] w-[420px] bg-crimson/12" aria-hidden="true" />

      <motion.div
        variants={cascade}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-x relative"
      >
        <motion.h2 variants={riseIn} className="display-lg text-center text-ink">
          Esse trabalho é <span className="hot">pra você</span> que:
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {painPoints.map((item) => (
            <motion.article key={item.img} variants={riseIn} className="card-hot">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.img}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              </div>
              <p className="px-6 pb-7 pt-1 font-body text-[0.9375rem] leading-[1.65] text-mute">
                <Highlighted text={item.text} hot={item.hot} />
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div variants={riseIn} className="mt-14 flex justify-center">
          <a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className="btn-hot">
            É o meu caso
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
