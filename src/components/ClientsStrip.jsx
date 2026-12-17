import { clients } from '../lib/site';

/** Faixa de logos de clientes rolando sem parar, com as bordas esmaecidas. */
export default function ClientsStrip() {
  // 4 cópias: a animação `drift` anda -50%, então a metade precisa ser idêntica
  // e larga o bastante para cobrir telas grandes sem abrir buraco no laço.
  const loop = [...clients, ...clients, ...clients, ...clients];

  return (
    <div
      className="relative overflow-hidden border-y border-hair bg-panel py-7"
      aria-label="Clientes atendidos"
    >
      <div
        className="flex w-max animate-drift items-center gap-16 pr-16 motion-reduce:animate-none"
        style={{ animationDuration: '40s' }}
      >
        {loop.map((client, i) => (
          <span
            key={`${client.name}-${i}`}
            aria-hidden={i >= clients.length ? 'true' : undefined}
            className="shrink-0 select-none"
          >
            <img
              src={client.logo}
              alt={client.name}
              height={48}
              draggable={false}
              className="h-12 w-auto opacity-50 brightness-0 invert transition-opacity duration-300 hover:opacity-90"
            />
          </span>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-panel to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-panel to-transparent" />
    </div>
  );
}
