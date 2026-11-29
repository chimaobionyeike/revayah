import { ArrowUpRight } from "lucide-react";
import { problems } from "@/config/site";
import { MotionSection } from "@/components/common/motion-section";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { mailtoUrl } from "@/lib/utils";

export function ProblemsSection() {
  return (
    <MotionSection id="problems" className="bg-[#fbfaf7] py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Why this matters"
          title="The problems we exist to solve."
          description="Africa becomes the world's centre for medical tourism only when people can reach quality care, clinicians have the support they need, and healthcare systems can work with confidence."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <article
              key={problem.title}
              className={index === 0 ? "rounded-[18px] border border-champagne/45 bg-white p-7 shadow-[0_24px_80px_rgba(13,59,46,0.08)]" : "rounded-[18px] border border-emerald/10 bg-white p-7 shadow-[0_18px_60px_rgba(13,59,46,0.04)]"}
            >
              {index === 0 ? <p className="text-xs font-semibold uppercase tracking-[0.14em] text-champagne">Where we start: Jos, Plateau State</p> : null}
              {index === 10 ? <p className="text-xs font-semibold uppercase tracking-[0.14em] text-champagne">The longer horizon</p> : null}
              <h3 className="mt-4 text-xl font-semibold text-foreground">{problem.title}</h3>
              <p className="mt-4 leading-7 text-muted">{problem.description}</p>
              <p className="mt-5 border-t border-emerald/10 pt-4 text-sm font-medium leading-6 text-emerald">
                How digital health helps: {problem.digitalHealthHelps}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-emerald/10 pt-8 md:flex-row md:items-center">
          <p className="max-w-2xl text-lg leading-8 text-muted">We begin in Jos, Plateau State, where access to quality care is hardest, and we build outward from there.</p>
          <Button asChild size="lg" className="shrink-0 !text-white">
            <a href={mailtoUrl()}>
              Start a conversation
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </MotionSection>
  );
}
