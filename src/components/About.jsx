import { motion } from 'framer-motion';
import { instagramUrl, contact } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

export default function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-panel py-section">
      <div className="bloom left-[8%] top-1/3 h-[520px] w-[520px] bg-crimson/14" aria-hidden="true" />

      <motion.div
        variants={cascade}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-x relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10"
      >
        <motion.div variants={riseIn} className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border border-glow">
            <img
              src="/images/israel-about.jpg"
              alt="Israel Bantim operando a câmera"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </motion.div>

        <div className="lg:col-span-6 lg:col-start-7">
          <motion.p variants={riseIn} className="display-lg text-mute">
            Prazer,
          </motion.p>
          <motion.h2 variants={riseIn} className="display-lg">
            <span className="hot">Israel Bantim</span>
          </motion.h2>

          <motion.p
            variants={riseIn}
            className="mt-8 max-w-measure font-body text-[1.0625rem] leading-[1.7] text-mute"
          >
            Meu trabalho começa antes da câmera ligar. Entender o que a sua marca
            precisa dizer, decidir como a luz vai contar isso, e só então gravar. É
            por esse motivo que o material não sai com{' '}
            <span className="font-semibold text-white">cara de vídeo feito às pressas</span> —
            sai com cara de cinema.
          </motion.p>

          <motion.p
            variants={riseIn}
            className="mt-5 max-w-measure font-body text-[1.0625rem] leading-[1.7] text-mute"
          >
            Cuido do processo inteiro:{' '}
            <span className="font-semibold text-white">
              direção, captação, edição, cor e finalização
            </span>
            . Você acompanha cada etapa e recebe o material pronto para publicar, já
            no formato de cada canal.
          </motion.p>

          <motion.div variants={riseIn} className="mt-9">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-outline"
            >
              Ver mais em @{contact.instagram}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
