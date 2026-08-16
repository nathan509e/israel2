import { motion } from 'framer-motion';
import { contact, whatsappUrl } from '../lib/site';
import { cascade, riseIn, inView } from '../lib/motion';

/** Full-bleed gradient band closing the page, as in the reference. */
export default function FinalCTA() {
  return (
    <section id="contato" className="relative overflow-hidden bg-hot-band">
      {/* Vertical edge wordmark, echoing the reference's spine text */}
      <span
        className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 rotate-180 text-[0.6875rem] font-bold uppercase tracking-[0.3em] text-black/25 lg:block"
        style={{ writingMode: 'vertical-rl' }}
        aria-hidden="true"
      >
        Israel Bantim
      </span>

      <motion.div
        variants={cascade}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-x grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:py-20"
      >
        <motion.h2 variants={riseIn} className="display-band text-black lg:col-span-7">
          Chegou a hora
          <br />
          do seu vídeo
          <br />
          parecer profissional
        </motion.h2>

        <motion.div variants={riseIn} className="lg:col-span-4 lg:col-start-9">
          <p className="font-body text-[1.0625rem] font-medium leading-[1.6] text-black/80">
            Me conta o que precisa gravar, para quando, e onde o vídeo vai rodar.
            Eu volto com o caminho e o orçamento.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-light mt-7"
          >
            Chamar no WhatsApp
          </a>

          <a
            href={`mailto:${contact.email}`}
            className="mt-5 inline-flex min-h-[44px] items-center text-[0.9375rem] font-semibold text-black/70 underline decoration-black/30 underline-offset-4 transition-colors hover:text-black"
          >
            {contact.email}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
