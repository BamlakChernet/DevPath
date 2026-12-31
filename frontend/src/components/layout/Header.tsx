import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, Map, Briefcase, Code2, LayoutDashboard, Layers, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/cn';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Courses',   href: '/courses',   icon: BookOpen },
  { label: 'Roadmap',   href: '/roadmap',   icon: Map },
  { label: 'Careers',   href: '/careers',   icon: Briefcase },
  { label: 'Skills',    href: '/skills',    icon: Layers },
  { label: 'DSA',       href: '/dsa',       icon: Code2 },
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
];

/**
 * Main application header — responsive with mobile drawer.
 */
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, isStaticMode } = useAuth();

  // Close mobile nav on route change
  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex h-14 items-center justify-between gap-4">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-lg tracking-tight text-foreground hover:text-brand-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            aria-label="DevPath — Home"
          >
            <span className="text-brand-600">DevPath</span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                  )
                }
              >
                <item.icon className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA / Auth */}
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

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex md:hidden items-center justify-center h-9 w-9 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-border bg-background"
          aria-label="Mobile navigation"
        >
          <nav className="container mx-auto px-4 py-3 max-w-7xl flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname.startsWith(item.href);
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={handleNavClick}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                  )}
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  {item.label}
                </NavLink>
              );
            })}

            <div className="pt-2 pb-1 border-t border-border mt-1 flex flex-col gap-2">
              {!isStaticMode && (
                isAuthenticated && user ? (
                  <Button asChild variant="outline" className="w-full" size="sm" onClick={handleNavClick}>
                    <Link to="/profile">
                      <User className="h-3.5 w-3.5" aria-hidden="true" />
                      {user.name}
                    </Link>
                  </Button>
                ) : (
                  <Button asChild variant="outline" className="w-full" size="sm" onClick={handleNavClick}>
                    <Link to="/login">Sign In</Link>
                  </Button>
                )
              )}
              <Button asChild className="w-full" size="sm" onClick={handleNavClick}>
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
