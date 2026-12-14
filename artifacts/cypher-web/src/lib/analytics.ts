// Cypher pilot analytics — provider-agnostic, privacy-light, DORMANT until a key lands.
//
// Why this exists: the new site is a parallel facade. To prove it earns a pilot you need the
// funnel — visitors -> add-to-cart -> checkout handoff -> Shopify orders. Layers 1-2 (this file +
// the event calls across the app) measure everything up to the handoff. The order count is then
// attributed on bycypher's OWN Shopify analytics via the UTM tags we stamp on the handoff URLs
// (withUtm below) — so no access to their systems is ever needed.
//
// TO ACTIVATE: drop a key into ANALYTICS_CONFIG below. Until then every track() call is a safe
// no-op (optionally console-logged with debug:true) and NOTHING is loaded over the network.

type Props = Record<string, string | number | boolean | null | undefined>;

export const ANALYTICS_CONFIG = {
  // --- Pick ONE provider and paste its key here to go live ---
  posthogKey: '',            // PostHog project API key (recommended: full funnel + sessions)
  posthogHost: 'https://eu.posthog.com',
  plausibleDomain: '',       // e.g. 'cypher-redesign.replit.app' (cookieless, privacy-first)
  // ------------------------------------------------------------
  debug: false,              // true => console.log every event (handy while wiring)
};

let loaded = false;
let posthog: any = null;

/** Lazily load the chosen provider's script — only ever runs when a key is configured. */
export function initAnalytics(): void {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    if (ANALYTICS_CONFIG.posthogKey) {
      // Minimal PostHog snippet loader
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/posthog-js/1.161.6/posthog.min.js';
      s.onload = () => {
        try {
          (window as any).posthog?.init(ANALYTICS_CONFIG.posthogKey, {
            api_host: ANALYTICS_CONFIG.posthogHost,
            capture_pageview: false, // we send our own
            persistence: 'memory',   // cookieless
          });
          posthog = (window as any).posthog;
        } catch { /* ignore */ }
      };
      document.head.appendChild(s);
    } else if (ANALYTICS_CONFIG.plausibleDomain) {
      const s = document.createElement('script');
      s.defer = true;
      s.setAttribute('data-domain', ANALYTICS_CONFIG.plausibleDomain);
      s.src = 'https://plausible.io/js/script.manual.js';
      document.head.appendChild(s);
    }
  } catch { /* analytics must never break the app */ }
}

function isLive(): boolean {
  return Boolean(ANALYTICS_CONFIG.posthogKey || ANALYTICS_CONFIG.plausibleDomain);
}

/** Fire a funnel event. Safe no-op until a provider key is configured. */
export function track(event: string, props: Props = {}): void {
  try {
    if (ANALYTICS_CONFIG.debug) {
      // eslint-disable-next-line no-console
      console.log('[analytics]', event, props);
    }
    if (!isLive() || typeof window === 'undefined') return;
    const clean = Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined && v !== null));
    if (ANALYTICS_CONFIG.posthogKey) {
      (posthog ?? (window as any).posthog)?.capture?.(event, clean);
    } else if (ANALYTICS_CONFIG.plausibleDomain) {
      (window as any).plausible?.(event, { props: clean });
    }
  } catch { /* never throw from analytics */ }
}

/** Page view on route change. */
export function trackPageView(path: string): void {
  track('page_view', { path });
}

/**
 * Stamp pilot-attribution UTM params onto a Shopify handoff URL so bycypher's own Shopify
 * analytics credits the resulting order to the pilot site. campaign distinguishes cart vs club.
 */
export function withUtm(url: string, campaign: string): string {
  try {
    const u = new URL(url);
    u.searchParams.set('utm_source', 'cypher-pilot');
    u.searchParams.set('utm_medium', 'facade');
    u.searchParams.set('utm_campaign', campaign);
    return u.toString();
  } catch {
    return url;
  }
}
