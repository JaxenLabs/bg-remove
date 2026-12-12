import { jaxbudget } from "./jaxbudget";
import { site } from "./site";

/**
 * OTHER APPS: the "Try our other apps" cards at the bottom of every page,
 * in this order. Each name and tagline comes from the app's Google Play
 * listing (its short description); keep it that way when editing, and never
 * mention pricing. JaxScan is not here: it is the main app of this site.
 */

export type OtherApp = {
  /** Used in `data-app` and in the referrer (utm_content=footer_apps_<key>). */
  key: string;
  name: string;
  tagline: string;
  /** Google Play package id. */
  id: string;
  /** Icon copied into this site, so the page makes no request to another server for it. */
  icon: string;
};

export const otherApps: OtherApp[] = [
  {
    key: "jaxfast",
    name: "JaxFast",
    tagline: "Intermittent fasting & meal planner, healthy recipes & Habit Garden",
    id: "com.jaxenlabs.jaxfit",
    icon: `${site.basePath}/apps/jaxfast.png`,
  },
  {
    key: "jaxbudget",
    name: "JaxBudget",
    tagline: "Scan receipts or speak. Money, subscription & expense tracker",
    id: jaxbudget.id,
    icon: jaxbudget.icon,
  },
  {
    key: "smartummah",
    name: "Smart Ummah",
    tagline: "Prayer times, Qibla compass, Quran, Dua, Dhikr & Tasbeeh",
    id: "com.jaxenlabs.smartummah",
    icon: `${site.basePath}/apps/smartummah.png`,
  },
];

/**
 * Google Play link with an install referrer, built like `jaxscan.play`, so the
 * Play Console shows which site (`utm_source`) brought the install and that it
 * came from this section (`utm_content=footer_apps_<key>`).
 */
export function otherAppPlay(app: OtherApp) {
  const referrer = encodeURIComponent(`utm_source=${site.utmSource}&utm_medium=web&utm_content=footer_apps_${app.key}`);
  return `https://play.google.com/store/apps/details?id=${app.id}&referrer=${referrer}`;
}
