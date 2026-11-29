import type { PropsWithChildren } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { IntroReveal } from "@/components/layout/intro-reveal";

export function SiteShell({ children }: PropsWithChildren) {
  return (
    <>
      <IntroReveal />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
