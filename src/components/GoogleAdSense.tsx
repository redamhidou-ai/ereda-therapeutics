import { useEffect, useRef, useState } from "react";

// ============================================================
// Google AdSense Configuration
// Replace 'ca-pub-XXXXXXXXXXXXXXXX' with your actual AdSense publisher ID
// Replace ad slot IDs with your actual ad slot numbers
// ============================================================
const ADSENSE_PUBLISHER_ID = "ca-pub-XXXXXXXXXXXXXXXX";
const ADSENSE_AD_SLOT = "1234567890";
const AD_REFRESH_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes

function loadAdSenseScript() {
  if (document.getElementById("adsense-script")) return;
  const script = document.createElement("script");
  script.id = "adsense-script";
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`;
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);
}

function GoogleAdSense() {
  const adRef = useRef<HTMLModElement>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [timeUntilRefresh, setTimeUntilRefresh] = useState(AD_REFRESH_INTERVAL_MS / 60000);

  // Load AdSense script on mount
  useEffect(() => {
    loadAdSenseScript();
  }, []);

  // Push ad to adsbygoogle on each refresh cycle
  useEffect(() => {
    try {
      const adsbygoogle = (window as any).adsbygoogle || [];
      (window as any).adsbygoogle = adsbygoogle;
      adsbygoogle.push({});
    } catch (e) {
      console.warn("AdSense push error:", e);
    }
  }, [refreshKey]);

  // Auto-refresh every 15 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey((prev) => prev + 1);
      setTimeUntilRefresh(AD_REFRESH_INTERVAL_MS / 60000);
    }, AD_REFRESH_INTERVAL_MS);

    // Countdown timer update every minute
    const countdown = setInterval(() => {
      setTimeUntilRefresh((prev) => Math.max(0, prev - 1 / 60));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(countdown);
    };
  }, []);

  return (
    <section className="w-full py-4 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            Sponsored Content — Pharmaceutical Ads
          </span>
        </div>
        <div
          className="bg-white/60 backdrop-blur-sm rounded-lg border border-border p-4 min-h-[90px] flex items-center justify-center"
          key={refreshKey}
        >
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: "block", width: "100%", minHeight: "90px" }}
            data-ad-client={ADSENSE_PUBLISHER_ID}
            data-ad-slot={ADSENSE_AD_SLOT}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
        <div className="text-center mt-2">
          <span className="text-xs text-muted-foreground">
            Ads refresh every 15 minutes • Next refresh in ~{Math.ceil(timeUntilRefresh)} min
          </span>
        </div>
      </div>
    </section>
  );
}

export default GoogleAdSense;
