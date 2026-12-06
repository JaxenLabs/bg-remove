import { site } from "./site";

/**
 * JAXBUDGET, a second Android app from the JaxScan team, promoted quietly
 * next to JaxScan (which stays the main app on this site). Every claim comes
 * from the JaxBudget Play Store listing ("Jax Budget: Scan, Say Expenses");
 * keep it that way when editing. Describe receipt scanning only as a feature:
 * never mention pricing (free, paid plans, trials, limits or unlimited), not
 * even in buttons.
 */

/** The icon is copied into this site (public/jaxbudget-icon.png) so the page makes no request to another server for it. */
export const jaxbudget = {
  name: "JaxBudget",
  title: "Jax Budget: Scan, Say Expenses",
  id: "com.jaxenlabs.jaxbudget",
  icon: `${site.basePath}/jaxbudget-icon.png`,
  /**
   * Google Play link with an install referrer, built like `jaxscan.play`, so
   * the Play Console shows which site (`utm_source`) and which spot
   * (`utm_content`: jaxbudget_side_card, jaxbudget_footer) brought the install.
   */
  play: (placement: string) => {
    const referrer = encodeURIComponent(`utm_source=${site.utmSource}&utm_medium=web&utm_content=jaxbudget_${placement}`);
    return `https://play.google.com/store/apps/details?id=com.jaxenlabs.jaxbudget&referrer=${referrer}`;
  },
} as const;

/** Shared label on every JaxBudget element. */
export const budgetEyebrow = "From the JaxScan team";

/** Small card under the JaxScan side card on wide screens. */
export const budgetSideCard = {
  title: "Know where every taka, dollar and pound goes.",
  text: "Budgets and bill reminders. Private: no bank login, no ads.",
  cta: "Get JaxBudget",
};

/** One line under the JaxScan card in the footer. */
export const budgetFooterLine = {
  text: "JaxBudget, scan a receipt or say what you spent.",
  cta: "Get JaxBudget",
};
