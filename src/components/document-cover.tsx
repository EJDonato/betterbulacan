'use client';

import Image from 'next/image';
import type { CSSProperties, PointerEvent } from 'react';

type DocumentCoverProps = {
  title: string;
  /** For example "First edition, page 29". */
  meta: string;
  href: string;
  /** Path of the cover image in `public/`. */
  cover: string;
  linkText?: string;
  /** Cover width in pixels. */
  width?: number;
};

const REST = { '--ry': '-24deg', '--rx': '0deg', '--lift': '0px' };

/** A document's real cover, shown as a small 3D book that turns toward the mouse. */
export function DocumentCover({
  title,
  meta,
  href,
  cover,
  linkText = 'Open the PDF',
  width = 130,
}: DocumentCoverProps) {
  function turn(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.setProperty('--ry', `${-6 + x * 14}deg`);
    card.style.setProperty('--rx', `${-y * 12}deg`);
    card.style.setProperty('--lift', '-6px');
  }

  function rest(event: PointerEvent<HTMLAnchorElement>) {
    for (const [name, value] of Object.entries(REST)) {
      event.currentTarget.style.setProperty(name, value);
    }
  }

  return (
    <a
      href={href}
      onPointerMove={turn}
      onPointerLeave={rest}
      style={REST as CSSProperties}
      className="group text-ink flex w-full items-center gap-6 py-4 pl-1"
    >
      <span
        className="block shrink-0 pl-1.5 perspective-[900px]"
        style={{ width }}
      >
        <span className="relative block aspect-[646/928] transform-[translateY(var(--lift))_rotateX(var(--rx))_rotateY(var(--ry))] transition-transform duration-200 ease-out transform-3d motion-reduce:transform-[rotateY(-24deg)] motion-reduce:transition-none">
          <span className="bg-navy-ink absolute inset-0 -translate-z-2 shadow-[6px_10px_18px_rgb(8_40_110/0.26)] transition-shadow duration-200 group-hover:shadow-[0_22px_34px_rgb(8_40_110/0.34)]" />
          <span className="absolute inset-y-0.5 -right-2 w-4 rotate-y-90 bg-[repeating-linear-gradient(90deg,var(--paper-2)_0_1px,#c6d2e3_1px_2px)]" />
          <Image
            src={cover}
            alt={`Cover of ${title}`}
            fill
            sizes={`${width}px`}
            className="translate-z-2 object-cover outline-1 -outline-offset-1 outline-[#c6d2e3]"
          />
        </span>
      </span>
      <span className="block min-w-0">
        <span className="font-heading block text-xl leading-tight font-bold tracking-tight">
          {title}
        </span>
        <span className="text-ink-2 mt-1 block">{meta}</span>
        <span className="text-navy mt-2.5 inline-block font-semibold underline underline-offset-4">
          {linkText}
        </span>
      </span>
    </a>
  );
}
