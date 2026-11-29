import Link from "next/link";
import { navigation, siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { mailtoUrl } from "@/lib/utils";
import { MobileNav } from "@/components/layout/mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald/10 bg-[#f7f7f5]/92 backdrop-blur-xl">
      <div className="container flex h-[72px] items-center justify-between md:h-20">
        <Link href="/" className="group inline-flex flex-col gap-1 text-emerald" aria-label="REVAYAH home">
          <span className="wordmark text-[1.05rem] text-emerald md:text-[1.22rem]">
            {siteConfig.name}
          </span>
          <span className="h-px w-full origin-left scale-x-75 bg-champagne transition duration-300 group-hover:scale-x-100" />
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-foreground/68 transition hover:text-emerald"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="primary" size="sm">
            <a href={mailtoUrl()}>Partner with Revayah</a>
          </Button>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
