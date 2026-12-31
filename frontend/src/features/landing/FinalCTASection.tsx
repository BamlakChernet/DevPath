import { Link } from 'react-router-dom';
import { ArrowRight, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FinalCTASection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="max-w-2xl mx-auto text-center">
          {/* Decorative element */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="h-1 rounded-full bg-brand-600 transition-all"
                  style={{ width: `${8 + i * 6}px`, opacity: 0.3 + i * 0.17 }}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance mb-5">
            Stop wondering what{' '}
            <span className="text-brand-600">to learn next.</span>
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
            Start where you are. Understand what you've learned. Find your next step.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-base px-8">
              <Link to="/onboarding">
                Start Your Journey
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-8">
              <Link to="/roadmap">
                <Map className="h-5 w-5" aria-hidden="true" />
                Explore the Roadmap
              </Link>
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
