import Script from "next/script";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

const validId = (id: string | undefined, pattern: RegExp) => (id && pattern.test(id) ? id : undefined);

/**
 * Loads Google Tag Manager when NEXT_PUBLIC_GTM_ID is set (recommended — add
 * GA4 and Google Ads conversion tags inside GTM). Without GTM, falls back to
 * gtag.js for GA4 (and optionally a Google Ads tag). Nothing loads when no
 * IDs are configured.
 */
export function AnalyticsScripts() {
  const gtm = validId(GTM_ID, /^GTM-[A-Z0-9]+$/);
  const ga4 = validId(GA4_ID, /^G-[A-Z0-9]+$/);
  const ads = validId(ADS_ID, /^AW-\d+$/);

  if (gtm) {
    // GTM-T5DFRMGQ is already installed in <head> in app/layout.tsx.
    if (gtm === "GTM-T5DFRMGQ") return null;
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
      </Script>
    );
  }

  const primary = ga4 ?? ads;
  if (!primary) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${primary}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${
          ga4 ? `gtag('config','${ga4}');` : ""
        }${ads ? `gtag('config','${ads}');` : ""}`}
      </Script>
    </>
  );
}
