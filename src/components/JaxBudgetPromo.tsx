import { budgetEyebrow, budgetFooterLine, budgetSideCard, jaxbudget } from "@/content/jaxbudget";
import { PlayGlyph } from "./JaxScanPromo";

/**
 * JAXBUDGET, a quiet second promotion. JaxScan stays the main app: these
 * elements are smaller, outlined (never the bold primary style), always come
 * after a JaxScan element, and carry `data-promo="jaxbudget"` so the tests
 * can check where they appear.
 */

/** The JaxBudget app icon (local copy of the Play Store icon). */
export function JaxBudgetIcon({ size, className = "" }: { size: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a static file; next/image adds nothing in a static export
    <img src={jaxbudget.icon} alt="JaxBudget app icon" width={size} height={size} loading="lazy" className={`shrink-0 ${className}`} />
  );
}

/** Compact card stacked under the JaxScan side card (wide screens only, hidden on short screens). */
export function JaxBudgetSideCard() {
  return (
    <aside
      data-promo="jaxbudget"
      aria-label="JaxBudget for Android"
      className="rounded-2xl border border-border bg-bg/70 p-3 text-left backdrop-blur-xl [@media(max-height:760px)]:hidden"
    >
      <p className="text-[0.5625rem] font-semibold tracking-wide text-muted uppercase">{budgetEyebrow}</p>
      <a href={jaxbudget.play("side_card")} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2">
        <JaxBudgetIcon size={32} className="size-8 rounded-lg" />
        <span className="text-xs font-semibold">{jaxbudget.name}</span>
      </a>
      <p className="mt-2 text-[0.6875rem] leading-snug font-medium">{budgetSideCard.title}</p>
      <p className="mt-1 text-[0.625rem] leading-snug text-muted">{budgetSideCard.text}</p>
      <a
        href={jaxbudget.play("side_card")}
        target="_blank"
        rel="noopener"
        className="btn-ghost mt-2.5 flex h-8 items-center justify-center gap-1 rounded-lg text-[0.6875rem] font-semibold"
      >
        <PlayGlyph className="size-3" />
        {budgetSideCard.cta}
      </a>
    </aside>
  );
}

/** One quiet line under the JaxScan card in the footer. */
export function JaxBudgetFooterLine() {
  return (
    <p data-promo="jaxbudget" className="mt-3 flex max-w-sm items-center gap-2 text-xs leading-snug text-muted">
      <JaxBudgetIcon size={20} className="size-5 rounded-md" />
      <span className="min-w-0">
        <span className="font-semibold">{budgetEyebrow}:</span>{" "}
        {budgetFooterLine.text}{" "}
        <a href={jaxbudget.play("footer")} target="_blank" rel="noopener" className="font-semibold whitespace-nowrap text-text underline decoration-border underline-offset-2 hover:text-accent">
          {budgetFooterLine.cta}
        </a>
      </span>
    </p>
  );
}
