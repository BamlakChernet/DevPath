import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

const PUBLIC_NAV = [
  { label: 'Courses', href: '/courses' },
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'Careers', href: '/careers' },
];

/**
 * Marketing / public page header.
 * Used on the home page and onboarding route.
 */
export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex h-14 items-center justify-between gap-4">

          {/* Logo */}
          <Link
            to="/"
            className="font-bold text-lg tracking-tight text-brand-600 hover:text-brand-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            aria-label="UNLOST — Home"
          >
            UNLOST
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Site navigation"
            className="hidden sm:flex items-center gap-1"
          >
            {PUBLIC_NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="px-3 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden sm:flex items-center gap-2">
            <Button asChild size="sm">
              <Link to="/onboarding">Get Started</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="inline-flex sm:hidden items-center justify-center h-9 w-9 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-3 max-w-7xl flex flex-col gap-1">
            {PUBLIC_NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors',
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border mt-1">
              <Button asChild className="w-full" size="sm" onClick={() => setMobileOpen(false)}>
                <Link to="/onboarding">Get Started</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
