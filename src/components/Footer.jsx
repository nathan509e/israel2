import { contact, instagramUrl } from '../lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-hair bg-void py-10">
      <div className="container-x flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#topo"
          className="inline-flex min-h-[44px] items-center font-display text-[1.0625rem] font-extrabold uppercase tracking-[-0.01em] text-ink"
        >
          Israel Bantim
        </a>

        <div className="flex flex-wrap items-center gap-8">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="label inline-flex min-h-[44px] items-center transition-colors hover:text-white"
          >
            Instagram
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="label inline-flex min-h-[44px] items-center transition-colors hover:text-white"
          >
            E-mail
          </a>
          <span className="label">{new Date().getFullYear()} Israel Bantim</span>
        </div>
      </div>
    </footer>
  );
}
