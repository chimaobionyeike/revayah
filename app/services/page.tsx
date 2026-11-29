import type { Metadata } from "next";
import { ServiceGrid } from "@/components/sections/service-grid";
import { ProcessSection } from "@/components/sections/process-section";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/common/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Services | Digital Health Market Access and Commercial Partnerships",
  description:
    "Explore REVAYAH services for digital health market understanding, commercial viability, buyers, regulation, localisation, outreach, strategy, and African expansion.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <section className="container py-24 md:py-32">
        <SectionHeading
          eyebrow="Services"
          title="A practical route into African healthcare markets."
          description="Our services help international digital health companies understand Nigeria, starting with Jos and Plateau State, then build a measured path into other Nigerian cities and wider African markets."
        />
      </section>
      <ServiceGrid />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
