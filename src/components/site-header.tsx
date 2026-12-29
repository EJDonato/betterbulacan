'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CONTAINER_CLASS, NAV } from '@/lib/site';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname.startsWith(href);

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
      <div
        className={cn(
          CONTAINER_CLASS,
          'flex items-center justify-between gap-x-6 py-1 pr-2 md:pr-6 lg:py-2',
        )}
      >
        <div className="flex items-center gap-2.5">
          <Link href="/" className="flex min-h-12 items-center py-1">
            <Image
              src="/logos/better-bulacan-logo.svg"
              alt="Better Bulacan"
              width={111}
              height={44}
              loading="eager"
              className="h-10 w-auto lg:h-11"
            />
          </Link>
          <span className="bg-navy-2 px-2 py-0.5 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase">
            Beta
          </span>
        </div>

        <button
          type="button"
          className="text-navy active:bg-navy-tint min-h-12 px-3 text-[1.0625rem] font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          aria-label="Main"
          className="hidden flex-wrap gap-1 text-[0.9375rem] font-medium lg:flex"
        >
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className={cn(
                'text-ink hover:bg-navy-tint active:bg-navy-tint flex min-h-11 items-center px-3',
                isActive(href) && 'bg-navy-tint text-navy-ink',
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="lg:hidden">
          {[...NAV, { href: '/about#help', label: 'Help build it' }].map(
            ({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  'border-rule text-navy hover:bg-navy-tint active:bg-navy-tint flex min-h-13 items-center border-t px-[18px] text-lg font-semibold md:px-6',
                  isActive(href) && 'bg-navy-tint text-navy-ink',
                )}
              >
                {label}
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
