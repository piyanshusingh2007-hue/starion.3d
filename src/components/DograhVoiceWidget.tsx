"use client";

import { useEffect } from "react";

const DOGHRA_WIDGET_SRC =
  "https://app.dograh.com/embed/dograh-widget.js?token=emb_P-8VIZ2oj7hwYIFYCtrfIecPCm3Yak-18bW2mEZkoog&environment=production&apiEndpoint=https://api.dograh.com";

export default function DograhVoiceWidget() {
  useEffect(() => {
    if (document.getElementById("dograh-widget")) return;

    const script = document.createElement("script");
    script.id = "dograh-widget";
    script.src = DOGHRA_WIDGET_SRC;
    script.setAttribute(
      "data-dograh-context",
      JSON.stringify({
        page_url: window.location.href,
        today: new Date().toISOString().slice(0, 10),
      })
    );
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
}
