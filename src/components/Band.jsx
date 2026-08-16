import { contact, instagramUrl } from '../lib/site';

/** Thin dark strip under the hero — same role as the reference's event bar. */
export default function Band() {
  return (
    <div className="border-y border-hair bg-panel">
      <div className="container-x flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
        <p className="font-body text-[0.9375rem] text-mute">
          Do roteiro à entrega final —{' '}
          <span className="font-semibold text-crimson">um profissional só</span>, do
          começo ao fim.
        </p>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="label inline-flex min-h-[44px] items-center transition-colors hover:text-white"
        >
          @{contact.instagram}
        </a>
      </div>
    </div>
  );
}
