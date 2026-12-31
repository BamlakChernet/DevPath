/**
 * HomePage — Phase 3: Landing Page
 *
 * Composed from section components in features/landing/.
 * Uses PublicLayout (no page container — full-bleed sections).
 */

import { HeroSection }            from '@/features/landing/HeroSection';
import { ProblemSection }         from '@/features/landing/ProblemSection';
import { SolutionSection }        from '@/features/landing/SolutionSection';
import { HowItWorksSection }      from '@/features/landing/HowItWorksSection';
import { CourseConnectionsSection } from '@/features/landing/CourseConnectionsSection';
import { DSASection }             from '@/features/landing/DSASection';
import { CareerPathsSection }     from '@/features/landing/CareerPathsSection';
import { ProgressSection }        from '@/features/landing/ProgressSection';
import { FinalCTASection }        from '@/features/landing/FinalCTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <CourseConnectionsSection />
      <DSASection />
      <CareerPathsSection />
      <ProgressSection />
      <FinalCTASection />
    </>
  );
}
