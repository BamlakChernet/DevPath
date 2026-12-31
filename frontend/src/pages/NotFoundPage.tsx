import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Compass } from 'lucide-react';

/**
 * 404 Not Found page.
 * Rendered outside AppLayout/PublicLayout — has its own minimal chrome.
 */
export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center"
    >
      {/* Logo */}
      <Link
        to="/"
        className="font-bold text-xl text-brand-600 tracking-tight mb-12"
        aria-label="DevPath — Home"
      >
        DevPath
      </Link>

      {/* Illustration number */}
      <div className="relative mb-6">
        <span
          className="text-[8rem] sm:text-[10rem] font-bold leading-none text-muted/30 select-none"
          aria-hidden="true"
        >
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <Compass className="h-12 w-12 text-brand-500" aria-hidden="true" />
        </div>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-foreground mb-2">
        You took a wrong turn
      </h1>
      <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
        This page doesn't exist. But don't worry — your learning journey is still on track.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button asChild>
          <Link to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/courses">Explore Courses</Link>
        </Button>
      </div>
    </main>
  );
}
