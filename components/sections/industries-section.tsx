import { industries } from "@/config/site";
import { MotionSection } from "@/components/common/motion-section";
import { SectionHeading } from "@/components/common/section-heading";

export function IndustriesSection() {
  return (
    <MotionSection className="bg-chocolate py-24 text-[#f7f7f5] md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Industries"
          title="The full spectrum of healthtech."
          description="We work with international healthtech companies across the full spectrum, with a shared ambition to improve access to quality care."
          className="[&_.eyebrow]:text-champagne [&_h2]:text-[#f7f7f5] [&_p]:text-[#e7dfd4]/78"
        />
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => {
          const Icon = industry.icon;
          return (
            <article key={industry.title} className="group rounded-[18px] border border-[#f7f7f5]/12 bg-[#f7f7f5] p-7 text-foreground transition duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-white hover:shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald/10 bg-white text-emerald">
                <Icon aria-hidden="true" className="h-5 w-5 stroke-[1.5]" />
              </div>
              <h3 className="mt-10 text-2xl font-semibold text-foreground">{industry.title}</h3>
              <div className="mt-5 h-px w-12 bg-champagne/55" />
              <p className="mt-4 leading-7 text-muted">{industry.description}</p>
            </article>
          );
        })}
      </div>
      </div>
    </MotionSection>
  );
}
