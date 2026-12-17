"use client";

import { useEffect, useSyncExternalStore } from 'react';
import Script from 'next/script';
import {
  ANALYTICS_IDS,
  analyticsConfigurado,
  eventoDoLink,
  gravarConsentimento,
  lerConsentimento,
  track,
  type Consentimento,
} from '@/lib/track';

const EVENTO_CONSENTIMENTO = 'aurum-consentimento';

function assinarConsentimento(aviso: () => void) {
  window.addEventListener(EVENTO_CONSENTIMENTO, aviso);
  window.addEventListener('storage', aviso);
  return () => {
    window.removeEventListener(EVENTO_CONSENTIMENTO, aviso);
    window.removeEventListener('storage', aviso);
  };
}

type AnalyticsProps = { ids?: typeof ANALYTICS_IDS };

// VEI-RD-187c: GA4, Microsoft Clarity e Meta Pixel. Cada um só existe se o ID
// estiver na variável de ambiente, e nenhum carrega antes do aceite (LGPD).
// Sem nenhum ID configurado, não aparece aviso nem script.
export function Analytics({ ids = ANALYTICS_IDS }: AnalyticsProps) {
  // undefined no servidor e na hidratação; depois, o que está no localStorage.
  const consentimento = useSyncExternalStore<Consentimento | null | undefined>(
    assinarConsentimento,
    lerConsentimento,
    () => undefined,
  );

  const aceito = consentimento === 'aceito';

  useEffect(() => {
    if (!aceito) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      const evento = eventoDoLink(link?.getAttribute('href') ?? null);
      if (!link || !evento) return;
      const local = link.closest('[id]')?.id || link.closest('header,footer,main')?.tagName.toLowerCase() || 'pagina';
      track(evento, local);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [aceito]);

  if (!analyticsConfigurado(ids)) return null;

  const decidir = (v: Consentimento) => {
    gravarConsentimento(v);
    window.dispatchEvent(new Event(EVENTO_CONSENTIMENTO));
  };

  return (
    <>
      {aceito && ids.ga4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids.ga4)}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(ids.ga4)});`}
          </Script>
        </>
      )}
      {aceito && ids.clarity && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(ids.clarity)});`}
        </Script>
      )}
      {aceito && ids.metaPixel && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(ids.metaPixel)});fbq('track','PageView');`}
        </Script>
      )}
      {consentimento === null && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed bottom-4 left-4 right-24 md:right-auto md:max-w-md z-50 rounded-xl bg-[#1c1c1c] text-[#F9F7F2] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] font-inter text-sm"
        >
          <p className="leading-relaxed mb-4">
            Usamos cookies de medição para entender como o site é usado e melhorar a experiência. Você aceita?
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => decidir('aceito')}
              className="rounded-full bg-wine-grad px-5 py-2 font-bold uppercase tracking-wider text-xs"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => decidir('recusado')}
              className="rounded-full border border-[#F9F7F2]/40 px-5 py-2 font-bold uppercase tracking-wider text-xs"
            >
              Recusar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
