import type { MortgageFlow } from '../types';
import { loadState } from '../store/localStorage';

interface Props {
  onStart: (flow: MortgageFlow | 'full') => void;
  onResume: () => void;
  hasSavedData?: boolean;
}

const choices = [
  {
    flow: 'property',
    title: 'Prověřit konkrétní byt',
    description: 'Zjistěte, kolik potřebujete při koupi a kolik vám bude zbývat po nastěhování.',
  },
  {
    flow: 'price',
    title: 'Zjistit, jak drahý byt hledat',
    description: 'Spočítejte si cenový strop podle úspor a toho, kolik chcete mít měsíčně stranou.',
  },
  {
    flow: 'full',
    title: 'Sestavit finanční plán',
    description: 'Propojte rozpočet s rezervou, bydlením, dětmi nebo důchodem.',
  },
] as const;

export default function WelcomeScreen({ onStart, onResume, hasSavedData = !!loadState() }: Props) {
  return (
    <div className="mx-auto py-6 sm:py-12">
      <header className="max-w-2xl">
        <h1 className="type-display mb-4 text-balance text-ink">Mám na vlastní bydlení?</h1>
        <p className="max-w-xl text-lg leading-relaxed text-ink-body">
          Prověřte si hypotéku sami nebo ve dvou. Uvidíte, kolik potřebujete na začátku a co koupě udělá s vaším rozpočtem.
        </p>
      </header>

      {hasSavedData && (
        <button
          type="button"
          onClick={onResume}
          className="mt-6 inline-flex min-h-[44px] items-center rounded-lg border border-line px-4 py-2 text-sm font-semibold text-brand hover:bg-tint-brand focus-visible:ring-2 focus-visible:ring-ink"
        >
          Pokračovat tam, kde jste skončili
        </button>
      )}

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {choices.map(({ flow, title, description }) => (
          <div
            key={flow}
            className="relative rounded-2xl border border-line bg-card p-5 transition-colors hover:border-line-strong hover:bg-raised focus-within:ring-2 focus-within:ring-ink"
          >
            <button
              type="button"
              onClick={() => onStart(flow)}
              aria-label={title}
              className="flex w-full items-start justify-between gap-2 rounded text-left font-semibold text-ink after:absolute after:inset-0 after:rounded-2xl focus:outline-none"
            >
              {title}
              <svg className="mt-0.5 size-4 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
          </div>
        ))}
      </div>

      <p className="mt-7 max-w-lg text-sm leading-relaxed text-ink-muted">
        Zdarma a bez registrace. Výpočty běží ve vašem prohlížeči. Pokud přehled
        nasdílíte, každý s odkazem uvidí zadané údaje.
      </p>

      <section aria-labelledby="porovnani-title" className="mt-7 rounded-2xl border border-line bg-tint-brand p-5">
        <h2 id="porovnani-title" className="font-semibold text-ink">Rozhodujete se mezi dvěma byty nebo nájmem?</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-body">
          Hledáme 10 domácností pro krátký test s fiktivními částkami. Zabere asi dvě minuty teď a dvě za týden.
          Na samostatném webu můžete dobrovolně odeslat odpovědi. Váš plán ani částky se tam nepřenesou.
        </p>
        <a
          className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4"
          href="https://mamnato-vyber-bydleni.miroslavreznik.chatgpt.site/"
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
        >
          Podívat se na test porovnání bydlení
          <span className="sr-only"> (otevře se na nové kartě)</span>
        </a>
      </section>

      <nav aria-label="Příklady výpočtů" className="mt-9 border-t border-line pt-5">
        <h2 className="text-sm font-semibold text-ink">Nejdřív se podívat na příklad</h2>
        <div className="flex flex-wrap gap-x-6 text-sm font-medium text-brand">
          <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="./jak-drahy-byt-si-mohu-dovolit/">Jak drahý byt hledat</a>
          <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="./kolik-nasporit-na-hypoteku/">Kolik naspořit na hypotéku</a>
          <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="./financni-rezerva/">Jak velkou rezervu držet</a>
        </div>
      </nav>
    </div>
  );
}
