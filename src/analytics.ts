// Visit statistics with GoatCounter (https://www.goatcounter.com): no cookies, so no consent banner.
// The endpoint comes from the build (VITE_GOATCOUNTER_URL, see .env.example). Without it nothing is sent.

import { takeReferrer } from './language';

const COUNT_JS = 'https://gc.zgo.at/count.js';

declare global {
  interface Window {
    goatcounter?: { referrer?: string; count?: (vars?: { referrer?: string }) => void };
  }
}

let firstPage = true;

/** Called once, before the first render. The script counts the page it loads on by itself. */
export function startAnalytics(endpoint: string | undefined = import.meta.env.VITE_GOATCOUNTER_URL) {
  firstPage = true;
  if (!endpoint) {
    return;
  }
  const referrer = takeReferrer();
  if (referrer !== undefined) {
    // The script keeps the settings it finds here.
    window.goatcounter = { ...window.goatcounter, referrer };
  }
  const script = document.createElement('script');
  script.async = true;
  script.src = COUNT_JS;
  script.dataset.goatcounter = endpoint;
  document.head.append(script);
}

/** Called when a page has its title and canonical address in place, which is where GoatCounter reads them. */
export function countPage() {
  if (firstPage) {
    firstPage = false;
    return;
  }
  // Until the script loads there is no count(); it will then count the page open at that moment.
  // document.referrer stays the same for the whole visit and belongs only to the first page.
  window.goatcounter?.count?.({ referrer: '' });
}
