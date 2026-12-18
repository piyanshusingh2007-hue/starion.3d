"use client";

import { useEffect } from "react";

const DOGRAH_WIDGET_SRC =
  "https://app.dograh.com/embed/dograh-widget.js?token=emb_P-8VIZ2oj7hwYIFYCtrfIecPCm3Yak-18bW2mEZkoog&environment=production&apiEndpoint=https://api.dograh.com";

declare global {
  interface Window {
    DograhWidget?: {
      init: () => Promise<void>;
      start: () => Promise<void>;
      stop: () => void;
      end: () => void;
      retry: () => Promise<void>;
      refresh: () => void;
      initInline: (opts: { container?: HTMLElement }) => void;
      getState: () => { isInitialized: boolean; connectionStatus: string };
      onReady: (cb: () => void) => void;
      onStatusChange: (cb: (status: string, title?: string, subtext?: string) => void) => void;
      onError: (cb: (err: Error) => void) => void;
    };
  }
}

export default function DograhVoiceWidget() {
  useEffect(() => {
    const notifyReady = () => {
      window.dispatchEvent(new Event("dograh-widget-loaded"));
      const w = window.DograhWidget;
      if (!w) return;
      const container = document.getElementById("dograh-inline-container");
      if (container && !w.getState?.().isInitialized) {
        w.init?.();
      } else {
        w.refresh?.();
      }
    };

    const existing = document.getElementById("dograh-widget") as HTMLScriptElement | null;
    if (existing) {
      if (window.DograhWidget) {
        notifyReady();
      } else {
        existing.addEventListener("load", notifyReady, { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.id = "dograh-widget";
    script.src = DOGRAH_WIDGET_SRC;
    script.setAttribute(
      "data-dograh-context",
      JSON.stringify({
        page_url: window.location.href,
        today: new Date().toISOString().slice(0, 10),
      })
    );
    script.async = true;
    script.addEventListener("load", notifyReady, { once: true });
    document.body.appendChild(script);
  }, []);

  return null;
}
