'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { BannerImage } from '@/components/BannerImage';
import type { MobileBannerArtwork } from '@/lib/types';

interface HeroBannerProps extends MobileBannerArtwork {
  imageUrl: string;
  title: string;
  description?: string | null;
  buttonText?: string | null;
  /** Blank means the button scrolls down to the next block on the page instead of navigating. */
  buttonLink?: string | null;
  /** The first hero extends up under the header. */
  first?: boolean;
}

const buttonClass =
  'inline-flex items-center gap-2 rounded-full bg-white/75 hover:bg-white backdrop-blur-md px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#10100F] shadow-sm hover:shadow-md transition-all active:scale-95';

export function HeroBanner({ imageUrl, title, description, buttonText, buttonLink, first = false, ...mobile }: HeroBannerProps) {
  const section = useRef<HTMLElement>(null);

  function scrollToNext() {
    (section.current?.nextElementSibling as HTMLElement | null)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      ref={section}
      className={`relative w-full h-[160vh] sm:h-[175vh] ${first ? '-mt-20' : ''}`}
    >
      {/* Tall background image spanning the full height */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <BannerImage imageUrl={imageUrl} title={title} sizes="100vw" priority={first} {...mobile} />

        {/* Cinematic gradient overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25 pointer-events-none" />
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>

      {/* The text stays in view while the taller image scrolls behind it. */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-end p-6 sm:p-12 md:p-16 lg:p-20 z-10 pointer-events-none">
        <div className="max-w-4xl space-y-4 pointer-events-auto">
          {first ? (
            <h1 className="text-white/85 font-black text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-tight leading-[0.92] select-none drop-shadow-md whitespace-pre-line">
              {title}
            </h1>
          ) : (
            <h2 className="text-white/85 font-black text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-tight leading-[0.92] select-none drop-shadow-md whitespace-pre-line">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-white/80 text-lg sm:text-2xl md:text-3xl font-medium tracking-tight drop-shadow-sm whitespace-pre-line">
              {description}
            </p>
          )}
          {buttonText && (
            <div className="pt-3">
              {buttonLink ? (
                buttonLink.startsWith('/') ? (
                  <Link href={buttonLink} className={buttonClass}>
                    <span>{buttonText}</span>
                  </Link>
                ) : (
                  <a href={buttonLink} className={buttonClass}>
                    <span>{buttonText}</span>
                  </a>
                )
              ) : (
                <button onClick={scrollToNext} className={buttonClass}>
                  <span>{buttonText}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
