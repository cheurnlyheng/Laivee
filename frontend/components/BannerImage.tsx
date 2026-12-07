import type { CSSProperties } from 'react';
import Image from 'next/image';
import { mediaUrl } from '@/lib/api';
import { MOBILE_BANNER_SCALE, mobileBannerPosition } from '@/lib/banner-artwork';
import type { MobileBannerArtwork } from '@/lib/types';

interface BannerImageProps extends MobileBannerArtwork {
  imageUrl: string;
  title: string;
  sizes: string;
  priority?: boolean;
}

export function BannerImage({ imageUrl, title, sizes, priority = false, ...mobile }: BannerImageProps) {
  const src = mediaUrl(imageUrl);
  const mobileSrc = mobile.mobileImageUrl ? mediaUrl(mobile.mobileImageUrl) : null;
  const style = {
    '--mobile-banner-position': mobileBannerPosition(mobile),
    '--mobile-banner-scale': MOBILE_BANNER_SCALE
  } as CSSProperties;

  return (
    <picture>
      {mobileSrc && <source media="(width < 640px)" srcSet={mobileSrc} />}
      <Image
        src={src}
        alt={title.replace(/\s+/g, ' ')}
        fill
        priority={priority && !mobileSrc}
        loading={priority && mobileSrc ? 'eager' : undefined}
        fetchPriority={priority && mobileSrc ? 'high' : undefined}
        sizes={sizes}
        unoptimized={src.startsWith('http')}
        className="object-cover object-[var(--mobile-banner-position)] max-sm:origin-[var(--mobile-banner-position)] max-sm:[scale:var(--mobile-banner-scale)] sm:object-top"
        style={style}
      />
    </picture>
  );
}
