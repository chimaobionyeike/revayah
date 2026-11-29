"use client";

import { useEffect, useState } from "react";

export function IntroReveal() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div aria-hidden="true" className="intro-reveal fixed inset-0 z-[100] flex items-center justify-center bg-chocolate text-[#f7f7f5]">
      <div className="text-center">
        <p className="wordmark text-4xl text-[#f7f7f5] sm:text-6xl">REVAYAH</p>
        <div className="luxury-rule mx-auto mt-5 w-40" />
        <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-champagne">Digital health. African transformation.</p>
      </div>
    </div>
  );
}
