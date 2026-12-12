import { otherAppPlay, otherApps } from "@/content/otherApps";

/**
 * "Try our other apps": three app cards above the copyright line. Each whole
 * card (badge included) is one big tap target that opens the app on Google
 * Play. Stacked as a list on phones, three columns from tablet width up.
 * The JaxBudget card keeps `data-promo="jaxbudget"` (see JaxBudgetPromo.tsx).
 */
export function OtherApps() {
  return (
    <section data-section="other-apps" aria-labelledby="other-apps-title" className="mx-auto max-w-5xl px-4 pb-12 lg:px-6">
      <h2 id="other-apps-title" className="text-xs font-semibold tracking-wide text-muted uppercase">
        Try our other apps
      </h2>
      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {otherApps.map((app) => (
          <li key={app.key} className="flex">
            <a
              href={otherAppPlay(app)}
              target="_blank"
              rel="noopener"
              aria-label={`Get ${app.name} on Google Play`}
              data-app={app.key}
              {...(app.key === "jaxbudget" ? { "data-promo": "jaxbudget" } : {})}
              className="card group flex w-full flex-col gap-3 p-4 transition-colors hover:border-accent/50 active:scale-[0.98]"
            >
              <span className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element -- a static file; next/image adds nothing in a static export */}
                <img src={app.icon} alt="" width={56} height={56} loading="lazy" className="size-14 shrink-0 rounded-2xl" />
                <span className="min-w-0">
                  <span className="block font-semibold">{app.name}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted">{app.tagline}</span>
                </span>
              </span>
              <span className="mt-auto">
                <GooglePlayBadge />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The "GET IT ON Google Play" badge: black, rounded, with the four-colour Play logo. Same size everywhere. */
function GooglePlayBadge() {
  return (
    <span className="inline-flex h-12 w-40 items-center gap-2.5 rounded-xl border border-[#a6a6a6] bg-black px-3 text-white transition-transform group-hover:border-white">
      <svg viewBox="0 0 24 26" className="h-7 w-[1.6rem] shrink-0" aria-hidden>
        <path fill="#4285F4" d="M1.6.7C1.2 1 1 1.6 1 2.3v21.4c0 .7.2 1.3.6 1.6L13.4 13 1.6.7z" />
        <path fill="#34A853" d="M1.6.7c.5-.4 1.2-.5 2-.1l13.6 7.8-3.8 4.6L1.6.7z" />
        <path fill="#FBBC04" d="M17.2 8.4l4.3 2.5c1.6.9 1.6 2.3 0 3.2l-4.3 2.5-3.8-3.6 3.8-4.6z" />
        <path fill="#EA4335" d="M13.4 13l3.8 3.6-13.6 7.8c-.8.5-1.5.4-2 .1L13.4 13z" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[0.625rem] font-medium tracking-wide">GET IT ON</span>
        <span className="mt-0.5 text-lg font-semibold tracking-tight whitespace-nowrap">Google Play</span>
      </span>
    </span>
  );
}
