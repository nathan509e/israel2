import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { nav, whatsappUrl } from '../lib/site';
import { spring } from '../lib/motion';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          scrolled ? 'border-b border-hair bg-void/85 backdrop-blur-md' : ''
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-8">
          <a
            href="#topo"
            className="inline-flex min-h-[44px] items-center font-display text-[1.0625rem] font-extrabold uppercase tracking-[-0.01em] text-ink"
          >
            Israel Bantim
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="label inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-hot hidden !min-h-[44px] !px-5 !text-[0.8125rem] md:inline-flex"
          >
            Orçamento
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="relative block h-[9px] w-6">
              <span className="absolute inset-x-0 top-0 h-px bg-ink" />
              <span className="absolute inset-x-0 bottom-0 h-px bg-ink" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-void md:hidden"
          >
            <div className="container-x flex h-[72px] items-center justify-between">
              <span className="font-display text-[1.0625rem] font-extrabold uppercase text-ink">
                Israel Bantim
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="flex h-11 w-11 items-center justify-center"
              >
                <span className="relative block h-4 w-4">
                  <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-ink" />
                  <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-ink" />
                </span>
              </button>
            </div>

            <nav className="container-x mt-10 flex flex-col">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.06 * i }}
                  className="display-lg border-t border-hair py-6 text-ink"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="container-x mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-hot w-full justify-center"
              >
                Chamar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
