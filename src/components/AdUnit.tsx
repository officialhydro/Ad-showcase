import React, { useEffect, useMemo, useRef } from 'react';
import type { AdSlotConfig } from '../data/ads';

interface AdUnitProps {
  ad: AdSlotConfig;
}

export const AdUnit: React.FC<AdUnitProps> = ({ ad }) => {
  const nativeHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (ad.kind !== 'native-container' || !ad.scriptSrc || !nativeHostRef.current) {
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${ad.scriptSrc}"]`
    );
    if (existing) {
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = ad.scriptSrc;
    nativeHostRef.current.appendChild(script);
  }, [ad.kind, ad.scriptSrc]);

  const iframeSrcDoc = useMemo(() => {
    if (
      ad.kind !== 'iframe-script' ||
      !ad.adKey ||
      !ad.scriptSrc ||
      !ad.width ||
      !ad.height
    ) {
      return '';
    }

    const optionsJson = JSON.stringify({
      key: ad.adKey,
      format: 'iframe',
      height: ad.height,
      width: ad.width,
      params: {},
    });

    return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      var atOptions = ${optionsJson};
    </script>
    <script data-cfasync="false" src="${ad.scriptSrc}"></script>
  </body>
</html>`;
  }, [ad.adKey, ad.height, ad.kind, ad.scriptSrc, ad.width]);

  return (
    <div className="ad-unit" data-slot-id={ad.id}>
      <div className="ad-unit__meta">
        <span className="ad-badge">{ad.label}</span>
        <span className="ad-format">{ad.formatTag}</span>
      </div>

      <div className="ad-slot-frame">
        {ad.kind === 'iframe-script' && (
          <iframe
            title={`${ad.label} ${ad.formatTag}`}
            srcDoc={iframeSrcDoc}
            width={ad.width}
            height={ad.height}
            frameBorder="0"
            scrolling="no"
            loading="lazy"
            className="ad-iframe"
          />
        )}

        {ad.kind === 'native-container' && ad.containerId && (
          <div ref={nativeHostRef} className="ad-native-host">
            <div id={ad.containerId} />
          </div>
        )}

        {ad.kind === 'direct-image' && ad.destinationUrl && (
          <a
            href={ad.destinationUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="ad-image-link"
            aria-label={`${ad.label} ${ad.formatTag}`}
          >
            <img
              src="/sponsor-slot.svg"
              alt={`${ad.label} placement`}
              width={ad.width ?? 300}
              height={ad.height ?? 250}
              className="ad-sponsor-img"
            />
          </a>
        )}
      </div>
    </div>
  );
};
