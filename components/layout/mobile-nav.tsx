"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/config/site";
import { Button } from "@/components/ui/button";
import { mailtoUrl } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnScroll = () => setOpen(false);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, []);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald/15 bg-white text-emerald shadow-[0_14px_40px_rgba(13,59,46,0.08)] transition hover:border-emerald focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
      </button>
      {open ? (
        <div id="mobile-navigation" className="absolute right-0 top-14 w-[min(88vw,23rem)] rounded-[18px] border border-emerald/10 bg-[#fbfaf7] p-5 shadow-[0_28px_90px_rgba(33,26,23,0.18)]">
          <div className="mb-5 flex items-center justify-between border-b border-emerald/10 pb-4">
            <span className="wordmark text-sm text-emerald">REVAYAH</span>
            <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted">Menu</span>
          </div>
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-base font-semibold text-foreground transition hover:bg-emerald/5 hover:text-emerald">
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-3 w-full !text-white">
              <a href={mailtoUrl()} onClick={() => setOpen(false)}>
                Partner with Revayah
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
