import { motion } from 'framer-motion';
import { useState } from 'react';
import { contact, niches } from '../lib/site';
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

        <motion.div variants={riseIn} className="lg:col-span-5 lg:col-start-8">
          <QuoteForm />

          <a
            href={`mailto:${contact.email}`}
            className="mt-5 inline-flex min-h-[44px] items-center text-[0.9375rem] font-semibold text-black/70 underline decoration-black/30 underline-offset-4 transition-colors hover:text-black"
          >
            ou escreva para {contact.email}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

const field =
  'mt-2 w-full rounded-2xl border border-hair bg-void/70 px-4 py-3.5 text-[0.9375rem] text-ink placeholder:text-mute/60 outline-none transition-colors focus:border-crimson focus:bg-void';

/** Quote request card — submits by opening WhatsApp with the answers prefilled. */
function QuoteForm() {
  const [data, setData] = useState({ nome: '', email: '', nicho: '' });
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    const msg = `Oi, Israel. Vim pelo site e quero um orçamento.\n\nNome: ${data.nome}\nE-mail: ${data.email}\nNicho: ${data.nicho}`;
    window.open(
      `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-glow bg-card p-7 shadow-cell sm:p-8"
    >
      <h3 className="headline-sm text-ink">
        Solicitar <span className="hot">orçamento</span>
      </h3>
      <p className="mt-3 text-[0.9375rem] leading-[1.6] text-mute">
        Preencha os dados abaixo e eu volto com uma proposta pensada para o seu negócio.
      </p>

      <label className="label mt-7 block">
        Seu nome *
        <input required value={data.nome} onChange={set('nome')} placeholder="Ex: Roberto Silva" className={`${field} normal-case tracking-normal font-medium`} />
      </label>

      <label className="label mt-5 block">
        Seu e-mail *
        <input required type="email" value={data.email} onChange={set('email')} placeholder="Ex: roberto@suaempresa.com" className={`${field} normal-case tracking-normal font-medium`} />
      </label>

      <label className="label mt-5 block">
        Seu nicho *
        <select required value={data.nicho} onChange={set('nicho')} className={`${field} normal-case tracking-normal font-medium appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2212%22%20height=%2212%22%20fill=%22none%22%20stroke=%22%23A59FAD%22%20stroke-width=%222%22%3E%3Cpath%20d=%22M3%204.5l3%203%203-3%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
          <option value="" disabled>Selecione seu nicho</option>
          {niches.map((n) => (
            <option key={n} value={n} className="bg-card">{n}</option>
          ))}
        </select>
      </label>

      <button type="submit" className="btn-hot mt-7 w-full">
        Contratar agora
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 2 11 13" />
          <path d="M22 2 15 22l-4-9-9-4 20-7z" />
        </svg>
      </button>
    </form>
  );
}
