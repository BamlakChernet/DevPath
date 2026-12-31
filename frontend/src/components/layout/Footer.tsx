import { Link } from 'react-router-dom';
import { Separator } from '@/components/ui/separator';

const FOOTER_LINKS = [
  {
    heading: 'Learn',
    items: [
      { label: 'Courses',   href: '/courses' },
      { label: 'Roadmap',   href: '/roadmap' },
      { label: 'DSA Guide', href: '/dsa' },
    ],
  },
  {
    heading: 'Explore',
    items: [
      { label: 'Career Paths', href: '/careers' },
      { label: 'Dashboard',    href: '/dashboard' },
    ],
  },
  {
    heading: 'Get Started',
    items: [
      { label: 'Onboarding',   href: '/onboarding' },
    ],
  },
];

/**
 * Site footer — shared across both public and app layouts.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-auto" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 py-10 max-w-7xl">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-1">
            <Link
              to="/"
              className="font-bold text-lg tracking-tight text-brand-600 hover:text-brand-700 transition-colors"
              aria-label="DevPath — Home"
            >
              DevPath
            </Link>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Find your way through Software Engineering.
            </p>
          </div>

          {/* Link groups */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.heading}>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-3">
                {group.heading}
              </h3>
              <ul className="space-y-2" role="list">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} DevPath. Built for Software Engineering students.</p>
          <p>
            Educational platform — content is sample/seed data for demo purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
