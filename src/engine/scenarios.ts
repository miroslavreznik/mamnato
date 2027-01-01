import type { WizardState } from '../types';
import { monthlyDisposable } from './cashflow';
import { dsti, dti, necessaryExpensesAfterPurchase } from './mortgage';
import { DEFAULTS } from './defaults';
import { purchaseCashPlan } from './purchasePlan';

export type ScenarioId =
  | 'cannot_afford_cashflow'
  | 'cannot_afford_dsti'
  | 'no_savings'
  | 'tight_but_possible'
  | 'ready_in_1_2_years'
  | 'ready_now'
  | 'very_comfortable';

export interface Scenario {
  id: ScenarioId;
  icon: string;
  title: string;
  description: string;
  tips: string[];
}

function buildScenarios(state: WizardState): Record<ScenarioId, Scenario> {
  // Nouzový fond z nezbytných výdajů PO koupi. Slovníček i karta „A co teď"
  // ho počítají takhle, tady se počítal ze všech dnešních výdajů, takže na
  // jedné obrazovce stály dvě různé částky pro tutéž věc. Uvádí se celý
  // rozsah, ať se číslo nerozejde s tou kartou, která staví na spodní hranici.
  const need = necessaryExpensesAfterPurchase(state);
  const emergencyFund = `${Math.round(need * 3).toLocaleString('cs-CZ')} až ${Math.round(need * 6).toLocaleString('cs-CZ')}`;

  return {
    cannot_afford_cashflow: {
      id: 'cannot_afford_cashflow',
      icon: '\u26A0\uFE0F',
      title: 'Nejdříve je potřeba stabilizovat rozpočet',
      description:
        'Vaše aktuální výdaje jsou vyšší než příjmy, takže v tuto chvíli není prostor pro spoření ani splácení hypotéky. Koupě nemovitosti by situaci ještě zhoršila. Dobrá zpráva je, že jakmile rozpočet vyrovnáte, otevřou se nové možnosti.',
      tips: [
        'Projděte si výdaje po kategoriích a hledejte, kde lze ušetřit. Často pomůže snížit náklady na předplatná, pojistky nebo dopravu.',
        'Pokud je příčinou nízký příjem, zvažte možnosti jeho navýšení, třeba brigádu, změnu zaměstnání nebo vyjednání přidání.',
        'Vraťte se do průvodce a zkuste upravit výdaje. Výsledky se okamžitě přepočítají.',
      ],
    },
    cannot_afford_dsti: {
      id: 'cannot_afford_dsti',
      icon: '\uD83C\uDFE6',
      title: 'Splátka by byla vůči příjmu velmi vysoká',
      description:
        'Splátky by tvořily více než 40 % čistého příjmu. Nejde o závazný limit, ale o hranici, nad kterou ČNB doporučuje bankám postupovat zvlášť obezřetně. Každá banka posuzuje bonitu podle vlastních pravidel.',
      tips: [
        'Snižte v modelu cenu nemovitosti o 500 000 Kč a porovnejte, jak se změní podíl splátek na příjmu.',
        'Při stejné sazbě delší splatnost obvykle sníží měsíční splátku, ale zvýší celkovou částku zaplacenou na úrocích.',
        'Pokud plánujete vyšší příjem v blízké budoucnosti (povýšení, návrat z rodičovské), může dávat smysl počkat 1–2 roky.',
      ],
    },
    no_savings: {
      id: 'no_savings',
      icon: '\uD83D\uDC22',
      title: 'Na koupi budete spořit více než 5 let',
      description:
        'I kdybyste na koupi odkládali všechno, co vám měsíčně zbývá, potřebnou hotovost byste naspořili za více než pět let. Pomůže vyšší měsíční odkládání nebo levnější nemovitost.',
      tips: [
        'Zkuste v průvodci snížit cenu cílové nemovitosti. Menší nebo vzdálenější nemovitost může být rozumným mezikrokem.',
        'Každý měsíc navíc odkládaný stranou zkrátí čekání. Zvyšte měsíční úspory o 2 000–5 000 Kč a sledujte, jak se horizont mění.',
        'U úspor na bydlení ověřte, kdy je budete potřebovat, za jakých podmínek je lze vybrat a zda jejich hodnota může klesnout. DIP je určený na stáří, předčasný výběr může mít daňové důsledky.',
      ],
    },
    tight_but_possible: {
      id: 'tight_but_possible',
      icon: '\u2696\uFE0F',
      title: 'Dosažitelné, ale s malou rezervou',
      description:
        'Rozpočet je napjatý nebo hotovost na koupi ještě chybí. Před koupí si ověřte nabídku banky a nechte si stranou potřebnou rezervu.',
      tips: [
        `Před podpisem smlouvy mějte stranou nouzový fond, ideálně 3–6 měsíců nezbytných výdajů (pro vás to je ${emergencyFund} Kč, už se splátkou místo nájmu). Tuto částku nezapočítávejte do akontace.`,
        'V části „Co kdyby“ si zkuste, jak by změna sazby po fixaci ovlivnila rozpočet.',
        'Pro srovnání můžete přidat dočasný pokles příjmu a sledovat, jak dlouho by vydržela rezerva.',
      ],
    },
    ready_in_1_2_years: {
      id: 'ready_in_1_2_years',
      icon: '\uD83C\uDFAF',
      title: 'Na koupi už zbývá dospořit část úspor',
      description:
        'Vlastní vklad, výdaje při koupi a rezervu byste při odkládání celé volné částky pokryli nejvýše za dva roky. Termín při zvoleném spoření najdete v časové ose.',
      tips: [
        'Zkuste porovnat inzerované ceny s cenami, za které se obdobné byty v lokalitě skutečně prodaly.',
        'Ověřte, jak by nižší odhad nemovitosti změnil potřebný vklad.',
        'Zkontrolujte, kolik peněz budete mít k dispozici k datu jednotlivých plateb.',
      ],
    },
    ready_now: {
      id: 'ready_now',
      icon: '\u2705',
      title: 'Vklad a rezerva v modelu vycházejí',
      description:
        'Máte dostatek úspor na vklad, výdaje při koupi a rezervu. Splátka je v rozumném poměru k příjmu. Banka provede vlastní posouzení bonity a hodnoty zástavy.',
      tips: [
        'Před podpisem nechte nemovitost zkontrolovat. Právní čistota (výpis z katastru, věcná břemena) a technický stav (vlhkost, elektrika, střecha) mohou výrazně ovlivnit skutečné náklady.',
        'Při srovnání nákladů na úvěr záleží kromě sazby i na poplatcích, splatnosti a délce fixace.',
        'Započítejte náklady na stěhování a opravy zvlášť, aby se nespotřebovala rezerva na nečekané výdaje.',
      ],
    },
    very_comfortable: {
      id: 'very_comfortable',
      icon: '\uD83D\uDE80',
      title: 'V modelu zbývá rezerva i po koupi',
      description:
        'Splátka hypotéky by tvořila jen malou část vašeho příjmu a máte dostatek úspor s rezervou. Výsledek závisí na zadaných příjmech, odhadu nemovitosti a sazbě.',
      tips: [
        'V modelu vychází nízký podíl splátek na příjmu. Skutečné podmínky úvěru stanoví banka.',
        'Zkuste v modelu změnit výši vlastního vkladu. Větší vklad sníží úvěr, ale také částku, která vám po koupi zůstane.',
        'Na časové ose si ověřte, zda budou volné peníze potřeba na další cíle.',
      ],
    },
  };
}

export function evaluateScenario(state: WizardState): Scenario {
  const disposable = monthlyDisposable(state);
  const dstiValue = dsti(state);
  const dtiValue = dti(state);
  const gap = purchaseCashPlan(state).cashGap;
  const months = disposable > 0 ? Math.ceil(gap / disposable) : Infinity;

  const scenarios = buildScenarios(state);

  if (disposable <= 0) return scenarios.cannot_afford_cashflow;
  if (dstiValue > DEFAULTS.dstiCaution) return scenarios.cannot_afford_dsti;
  if (months > 60) return scenarios.no_savings;
  // Splátka je blízko hranice zvýšené obezřetnosti → napjaté bez ohledu na úspory.
  if (dstiValue > 0.35) return scenarios.tight_but_possible;
  // DSTI je v pohodě; rozhoduje, jak daleko je akontace.
  if (gap > 0 && months <= 24) return scenarios.ready_in_1_2_years;
  if (gap > 0) return scenarios.tight_but_possible; // 24 < months <= 60
  if (dstiValue < 0.25 && dtiValue < 5) return scenarios.very_comfortable;
  return scenarios.ready_now;
}
