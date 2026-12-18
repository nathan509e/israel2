import { useSyncExternalStore } from 'react';

// Só um vídeo do site toca com som por vez. Navegadores só liberam áudio depois
// de um toque do visitante, então todo vídeo começa mudo e o som é ligado pelo
// botão (SoundToggle). Ligar o som de um vídeo silencia o que estava com som.
let activeId = null;
const listeners = new Set();

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function useSound(id) {
  const current = useSyncExternalStore(subscribe, () => activeId);
  const on = current === id;

  const toggle = () => {
    activeId = on ? null : id;
    listeners.forEach((fn) => fn());
  };

  return { on, toggle };
}
