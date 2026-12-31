import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/cn';

const PUBLIC_NAV = [
  { label: 'Courses', href: '/courses' },
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'Careers', href: '/careers' },
  { label: 'Skills', href: '/skills' },
  { label: 'DSA', href: '/dsa' },
  { label: 'Dashboard', href: '/dashboard' },
];

/**
 * Marketing / public page header.
 * Used on the home page, onboarding, login, and register routes.
 */
export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, isStaticMode } = useAuth();

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="font-bold text-lg tracking-tight text-brand-600 hover:text-brand-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            aria-label="DevPath — Home"
          >
            DevPath
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Site navigation"
            className="hidden md:flex items-center gap-1"
          >
            {PUBLIC_NAV.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'px-3 py-1.5 rounded-md text-sm transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Auth / CTA */}
          <div className="hidden md:flex items-center gap-2">
            {!isStaticMode && (
              isAuthenticated && user ? (
                <Button asChild variant="outline" size="sm">
                  <Link to="/profile">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    {user.name.split(' ')[0]}
                  </Link>
                </Button>
              ) : (
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">Sign In</Link>
                </Button>
              )
            )}
            <Button asChild size="sm">
              <Link to={isAuthenticated ? '/dashboard' : '/onboarding'}>
                {isAuthenticated ? 'Dashboard' : 'Get Started'}
              </Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="inline-flex md:hidden items-center justify-center h-9 w-9 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-expanded={mobileOpen}
            aria-controls="public-mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div id="public-mobile-nav" className="md:hidden border-t border-border bg-background">
          <nav aria-label="Mobile navigation" className="container mx-auto px-4 py-3 max-w-7xl flex flex-col gap-1">
            {PUBLIC_NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border mt-1 flex flex-col gap-2">
              {!isStaticMode && (
                isAuthenticated && user ? (
                  <Button asChild variant="outline" className="w-full" size="sm" onClick={closeMenu}>
                    <Link to="/profile">
                      <User className="h-3.5 w-3.5" aria-hidden="true" />
                      {user.name}
                    </Link>
                  </Button>
                ) : (
                  <Button asChild variant="outline" className="w-full" size="sm" onClick={closeMenu}>
                    <Link to="/login">Sign In</Link>
                  </Button>
                )
              )}
              <Button asChild className="w-full" size="sm" onClick={closeMenu}>
                <Link to={isAuthenticated ? '/dashboard' : '/onboarding'}>
                  {isAuthenticated ? 'Dashboard' : 'Get Started'}
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
