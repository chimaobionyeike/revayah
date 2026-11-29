import type { Metadata } from "next";
import { IndustriesSection } from "@/components/sections/industries-section";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/common/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Industries | Healthtech, Diagnostics, Medical Technology",
  description:
    "REVAYAH supports international healthtech, diagnostics, medical technology, healthcare software, devices, and investment companies entering Nigeria and Africa.",
  path: "/industries"
});

export default function IndustriesPage() {
  return (
    <>
      <section className="container py-24 md:py-32">
        <SectionHeading
          eyebrow="Industries"
          title="Healthtech segments where trust shapes commercial access."
          description="REVAYAH works with companies whose products and platforms require careful stakeholder alignment, clinical credibility, implementation readiness, and long-term institutional confidence."
        />
      </section>
      <IndustriesSection />
      <CtaSection />
    </>
  );
}
