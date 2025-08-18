
'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';

export default function DrawPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const searchParams = useSearchParams();

  const theme = searchParams.get('theme');
  const lang = searchParams.get('lang');

  const uiTheme = theme === 'dark' ? 'dark' : 'min';
  const iframeSrc = `/webapp/index.html?embed=1&ui=${uiTheme}${lang ? `&lang=${lang}` : ''}`;

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) {
      return;
    }

    const handleLoad = () => {
      const xml = sessionStorage.getItem('openXml');
      if (xml) {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ action: 'load', xml }),
          '*'
        );
        sessionStorage.removeItem('openXml');
      }

      if (theme === 'dark') {
        iframe.contentWindow?.postMessage(
          { action: 'setTheme', theme: 'dark' },
          '*'
        );
      }
    };

    iframe.addEventListener('load', handleLoad);

    return () => {
      iframe.removeEventListener('load', handleLoad);
    };
  }, [iframeSrc, theme]);

  return (
    <div className="w-full h-[calc(100vh-4rem)] bg-background">
      <iframe
        key={iframeSrc}
        ref={iframeRef}
        src={iframeSrc}
        title="Draw.io Editor"
        className="w-full h-full border-none"
      />
    </div>
  );
}
