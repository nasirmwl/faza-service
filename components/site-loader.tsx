"use client";

import { useEffect, useState } from "react";
import { PlumbingLoader } from "./plumbing-loader";

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const minDisplayMs = 1400;
    const fadeMs = 500;
    const startedAt = Date.now();

    const safetyReady = window.setTimeout(() => {
      document.documentElement.classList.add("site-ready");
    }, 3200);

    const finish = () => {
      const elapsed = Date.now() - startedAt;
      const delay = Math.max(0, minDisplayMs - elapsed);

      window.setTimeout(() => {
        document.documentElement.classList.add("site-ready");
        setFadeOut(true);
        window.setTimeout(() => setVisible(false), fadeMs);
      }, delay);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.clearTimeout(safetyReady);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-linear-to-br from-navy via-[#153059] to-[#0f2347] transition-opacity duration-500 ${
        fadeOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <PlumbingLoader />
    </div>
  );
}
