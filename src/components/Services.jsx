import { motion } from 'framer-motion';
import { services } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

export default function Services() {
  return (
    <section id="servicos" className="py-section">
      <motion.div
        variants={cascade}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-x"
      >
        <motion.p variants={riseIn} className="label">
          Serviços
        </motion.p>
        <motion.h2 variants={riseIn} className="display-lg mt-4 max-w-[20ch] text-ink">
          Um time inteiro dentro de <span className="hot">uma</span> pessoa.
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <motion.article
              key={service.n}
              variants={riseIn}
              className="card-hot flex flex-col gap-3 p-7"
            >
              <span className="font-display text-[0.9375rem] font-bold text-crimson">
                {service.n}
              </span>
              <h3 className="headline-sm text-ink">{service.name}</h3>
              <p className="font-body text-[0.9375rem] leading-[1.6] text-mute">
                {service.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
