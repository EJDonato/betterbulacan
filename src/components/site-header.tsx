'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV } from '@/lib/site';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);
  const linkClass = (href: string) =>
    cn(
      'flex min-h-11 items-center px-3 text-sm font-medium text-ink hover:bg-navy-tint hover:text-navy-ink',
      isActive(href) && 'bg-navy-tint text-navy-ink',
    );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onDesktop = () => {
      if (desktop.matches) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktop);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
    };
  }, []);

  return (
    <header className="border-rule bg-paper border-b">
      <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-3 px-[18px] py-2 md:px-6 lg:px-8">
        <Link
          href="/"
          className="font-heading text-ink flex min-h-11 items-center text-lg font-bold tracking-tight"
        >
          Better Bulacan
        </Link>

        <button
          type="button"
          className="text-ink hover:bg-navy-tint inline-flex size-11 items-center justify-center lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={linkClass(href)}
              aria-current={isActive(href) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-rule border-t px-[18px] py-2 lg:hidden"
        >
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(linkClass(href), 'w-full')}
              aria-current={isActive(href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
