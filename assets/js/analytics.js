// Google Analytics (gtag.js). The measurement ID comes from the data-ga-id
// attribute of this script's tag (_includes/head.html).
const gaId = document.currentScript.dataset.gaId;

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

gtag('js', new Date());
gtag('config', gaId, {
  anonymize_ip: true,
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  cookie_flags: 'Secure'
});
