"use client";

import { useEffect, useState } from "react";

/** Brief branded intro, shown once per browser session. */
export default function Preloader() {
  const [state, setState] = useState<"show" | "done" | "skip">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("arhan-intro") === "1";
      sessionStorage.setItem("arhan-intro", "1");
    } catch {
      /* storage unavailable — just show once */
    }
    if (seen) {
      setState("skip");
      return;
    }
    const t = setTimeout(() => setState("done"), 1350);
    return () => clearTimeout(t);
  }, []);

  if (state === "skip") return null;
  return (
    <div className={`preloader ${state === "done" ? "is-done" : ""}`} aria-hidden="true">
      <div className="preloader-inner">
        <img src="/media/logo-mark.png" alt="" />
        <div className="preloader-word">
          <span>ARHAN</span>
        </div>
        <div className="preloader-bar">
          <i />
        </div>
      </div>
    </div>
  );
}
