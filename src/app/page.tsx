import { JsonLd } from "@/components/shared/json-ld";
import { faq } from "@/content";
import { CandidatesSection } from "@/features/candidates/components/candidates-section";
import { About } from "@/features/landing/components/about";
import { Challenges } from "@/features/landing/components/challenges";
import { Expertises } from "@/features/landing/components/expertises";
import { Faq } from "@/features/landing/components/faq";
import { FinalCta } from "@/features/landing/components/final-cta";
import { Hero } from "@/features/landing/components/hero";
import { Methodology } from "@/features/landing/components/methodology";
import { References } from "@/features/landing/components/references";
import { Sectors } from "@/features/landing/components/sectors";
import { TrustIndicators } from "@/features/landing/components/trust-indicators";
import { WhyCto } from "@/features/landing/components/why-cto";
import { RecruitmentRequestSection } from "@/features/recruitment-request/components/recruitment-request-section";
import { faqJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <Challenges />
      <Expertises />
      <WhyCto />
      <Methodology />
      <Sectors />
      <About />
      <References />
      <CandidatesSection />
      <RecruitmentRequestSection />
      <Faq />
      <FinalCta />
      <JsonLd data={faqJsonLd(faq)} />
    </>
  );
}
