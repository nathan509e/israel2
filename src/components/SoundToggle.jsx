import { Volume2, VolumeX } from 'lucide-react';

/** Botão de som sobre o vídeo. `labeled` mostra o texto (usado no hero). */
export default function SoundToggle({ on, onClick, labeled = false, className = '' }) {
  const label = on ? 'Desligar o som' : 'Ligar o som';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-void/70 text-white backdrop-blur-md transition-colors hover:border-crimson ${
        labeled ? 'px-5 text-[0.8125rem] font-bold' : 'w-11'
      } ${className}`}
    >
      {on ? <Volume2 size={20} /> : <VolumeX size={20} />}
      {labeled && <span>{on ? 'Som ligado' : 'Ativar som'}</span>}
    </button>
  );
}
