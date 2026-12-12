import { budgetEyebrow, budgetSideCard, jaxbudget } from "@/content/jaxbudget";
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
