import { czkMonthly } from '../../engine/format';

const products = [
  {
    name: 'Doplňkové penzijní spoření (DPS)',
    stateSupport: '20 % z vlastního vkladu 500 až 1 699 Kč; maximum 340 Kč měsíčně od vkladu 1 700 Kč. Přispívat může i zaměstnavatel.',
    tax: 'Bez přiznaného starobního důchodu se do společného limitu 48 000 Kč ročně počítá část vkladu nad 1 700 Kč měsíčně.',
    access: 'Peníze jsou určené na stáří; předčasný výběr obvykle znamená ztrátu části podpory.',
    role: 'Výsledek závisí na strategii účastnického fondu, vývoji trhu a poplatcích.',
  },
  {
    name: 'DIP',
    stateSupport: 'Bez státního příspěvku. Přispívat může zaměstnavatel; jeho příspěvky na podporované produkty mají společný limit osvobození 50 000 Kč ročně.',
    tax: 'Vlastní vklady lze uplatnit ve společném limitu 48 000 Kč ročně.',
    access: 'Pro zachování podpory nejdříve po 120 měsících a zároveň v 60 letech.',
    role: 'Daňový režim pro dlouhodobé investování. Nabídka investic a poplatky se liší.',
  },
  {
    name: 'Vlastní ETF účet',
    stateSupport: 'Bez státního příspěvku a bez zvýhodněného příspěvku zaměstnavatele.',
    tax: 'Bez odpočtu produktu na stáří; platí běžná daňová pravidla pro cenné papíry.',
    access: 'Prodej není vázaný na dosažení 60 let.',
    role: 'Hodnota může i výrazně klesnout. Prodej v nevhodnou dobu může znamenat ztrátu.',
  },
];

interface Props {
  monthlyContribution: number;
  yearsToRetirement: number;
}

export default function RetirementProductComparison({ monthlyContribution, yearsToRetirement }: Props) {
  const headline = monthlyContribution < 500
    ? 'Pod hranicí státního příspěvku u DPS'
    : monthlyContribution < 1700
      ? 'Pásmo státního příspěvku 20 % u DPS'
      : 'Hranice maximálního státního příspěvku u DPS';

  return (
    <section className="mb-6" aria-labelledby="retirement-products-title">
      <div className="p-4 sm:p-5 rounded-xl border border-line bg-tint-brand">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Model státní podpory</p>
        <h3 className="mt-1 text-lg font-semibold text-ink">{headline}</h3>
        <p className="mt-2 text-sm text-ink-body">
          V plánu na stáří počítáte s částkou {czkMonthly(monthlyContribution)}.
          U DPS vzniká při splnění podmínek nárok na státní příspěvek
          od vlastního vkladu 500 Kč měsíčně. Od 1 700 Kč už podpora neroste.
          {yearsToRetirement < 10 && ' Do plánovaného důchodu zbývá méně než deset let. U nového DIP by v té době ještě neuplynula doba potřebná pro zachování daňové podpory.'}
        </p>
        <p className="mt-2 text-xs text-ink-muted">
          Srovnání předpokládá, že vám nebyl přiznán starobní důchod. Nárok na podporu,
          daňový základ, příspěvky zaměstnavatele a poplatky jednotlivých produktů zde neověřujeme.
        </p>
      </div>

      <h3 id="retirement-products-title" className="mt-6 text-base font-semibold text-ink mb-1">
        Jak se liší DPS, DIP a vlastní ETF účet?
      </h3>
      <p className="text-sm text-ink-muted mb-4">
        DPS a DIP určují podporu a podmínky výběru. ETF je investice, kterou lze držet samostatně
        a u některých poskytovatelů také uvnitř DIP. Proto je oddělujeme od grafu výnosů níže.
      </p>

      <div className="sm:hidden space-y-3">
        {products.map((product) => (
          <article key={product.name} className="rounded-xl border border-line p-4">
            <h4 className="font-semibold text-ink">{product.name}</h4>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="font-medium text-ink-label">Stát a zaměstnavatel</dt>
                <dd className="text-ink-body">{product.stateSupport}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink-label">Daňový odpočet</dt>
                <dd className="text-ink-body">{product.tax}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink-label">Dostupnost peněz</dt>
                <dd className="text-ink-body">{product.access}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink-label">Role v plánu</dt>
                <dd className="text-ink-body">{product.role}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-ink-muted">
              <th className="py-2 pr-3">Varianta</th>
              <th className="py-2 px-3">Stát a zaměstnavatel</th>
              <th className="py-2 px-3">Daňový odpočet</th>
              <th className="py-2 px-3">Dostupnost peněz</th>
              <th className="py-2 pl-3">Role v plánu</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.name} className="border-b border-line align-top">
                <td className="py-3 pr-3 font-semibold text-ink">{product.name}</td>
                <td className="py-3 px-3 text-ink-body">{product.stateSupport}</td>
                <td className="py-3 px-3 text-ink-body">{product.tax}</td>
                <td className="py-3 px-3 text-ink-body">{product.access}</td>
                <td className="py-3 pl-3 text-ink-body">{product.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-ink-faint">
        Podmínky podpory jsou shrnuté k srpnu 2026.{' '}
        <a
          href="https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/zamestnanci-zamestnavatele/dotazy-a-odpovedi/2026/aktualni-dotazy-a-odpovedi-k-dani-z"
          target="_blank"
          rel="noreferrer"
          className="text-brand hover:underline"
        >
          Ověřit aktuální podmínky u Finanční správy
        </a>
      </p>
    </section>
  );
}
