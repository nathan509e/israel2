import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SoundToggle from './SoundToggle';
import { useSound } from '../lib/sound';
import { whatsappUrl, instagramUrl, contact } from '../lib/site';
import { cascade, riseIn, spring } from '../lib/motion';

/** Diagonal crimson beams raking across the frame, as in the reference. */
function Beams() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="bloom left-[-12%] top-[-18%] h-[540px] w-[540px] bg-crimson/25" />
      <div className="bloom right-[6%] top-[8%] h-[620px] w-[620px] bg-magenta/20" />
      <div className="bloom bottom-[-30%] left-[30%] h-[480px] w-[480px] bg-crimson/10" />

      <div className="beam animate-beam left-[6%] top-[-30%] h-[150%] w-[3px] rotate-[24deg]" />
      <div
        className="beam animate-beam left-[13%] top-[-30%] h-[150%] w-[6px] rotate-[24deg] opacity-70"
        style={{ animationDelay: '1.2s' }}
      />
      <div
        className="beam animate-beam left-[21%] top-[-30%] h-[150%] w-[2px] rotate-[24deg] opacity-50"
        style={{ animationDelay: '2.4s' }}
      />
      <div
        className="beam animate-beam right-[16%] top-[-40%] h-[150%] w-[2px] rotate-[24deg] opacity-40"
        style={{ animationDelay: '0.6s' }}
      />
    </div>
  );
}

export default function Hero() {
  const videoRef = useRef(null);
  const sound = useSound('hero');

  // Muted é controlado aqui (o atributo do React só vale na montagem).
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = !sound.on;
  }, [sound.on]);

  // Respeita quem pediu menos movimento: fica parado na capa.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) videoRef.current?.pause();
  }, []);

  return (
    <section id="topo" className="relative overflow-hidden pb-section pt-[104px]">
      <Beams />

      <motion.div
        variants={cascade}
        initial="hidden"
        animate="show"
        className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6"
      >
        {/* Copy */}
        <div className="lg:col-span-6">
          <motion.div
            variants={riseIn}
            className="inline-flex items-center gap-2.5 rounded-full border border-glow bg-card/70 px-4 py-2 backdrop-blur"
          >
            <span className="h-[7px] w-[7px] animate-rec-pulse rounded-full bg-crimson" />
            <span className="label !text-white/85">Filmmaker</span>
          </motion.div>

          <motion.h1 variants={riseIn} className="display-xl mt-7 text-ink">
            Seu produto merece
            <br />
            um vídeo que <span className="hot">vende</span>,
            <br />
            não um que só enfeita.
          </motion.h1>

          <motion.p
            variants={riseIn}
            className="mt-7 max-w-measure font-body text-[1.0625rem] leading-[1.7] text-mute"
          >
            Direção, captação e finalização para marcas, artistas e restaurantes que
            não podem parecer amadores na tela. Você diz o que precisa vender — eu
            decido como a luz vai contar isso.
          </motion.p>

          <motion.div variants={riseIn} className="mt-9 flex flex-wrap items-center gap-4">
            <a href={whatsappUrl} target="_blank" rel="noreferrer noopener" className="btn-hot">
              Quero um orçamento
            </a>
            <a href="#trabalhos" className="btn-outline">
              Ver trabalhos
            </a>
          </motion.div>

          <motion.p variants={riseIn} className="mt-6 text-[0.8125rem] leading-relaxed text-mute/70">
            Retorno pelo WhatsApp com o caminho e o valor. Sem formulário, sem enrolação.
          </motion.p>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...spring, delay: 0.15 }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
            <video
              ref={videoRef}
              className="aspect-[9/16] w-full rounded-[2rem] border border-glow bg-card object-cover shadow-cell"
              src="/videos/hero-reels.mp4"
              poster="/videos/poster-hero-reels.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Reel de Israel Bantim em ação"
            />

            <SoundToggle
              labeled
              on={sound.on}
              className="absolute right-4 top-4"
              onClick={() => {
                const video = videoRef.current;
                if (video) {
                  video.muted = sound.on;
                  video.play().catch(() => {});
                }
                sound.toggle();
              }}
            />

            {/* Floating credential chip, echoing the reference's overlay cards */}
            <div className="absolute -bottom-2 left-0 animate-float rounded-2xl border border-glow bg-card/85 px-5 py-4 backdrop-blur-md sm:left-4">
              <p className="label">Direção e captação</p>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[44px] items-center font-display text-[1.0625rem] font-bold text-white transition-colors hover:text-crimson"
              >
                @{contact.instagram}
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
