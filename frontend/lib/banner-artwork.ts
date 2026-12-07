import type { MobileBannerArtwork } from './types';

export const MOBILE_BANNER_DEFAULT_X = 50;
export const MOBILE_BANNER_DEFAULT_Y = 0;

// Cover can leave no overflow on one axis. A small additional scale makes both sliders usable.
export const MOBILE_BANNER_SCALE = 1.1;

export function mobileBannerPosition({ mobilePositionX, mobilePositionY }: MobileBannerArtwork) {
  return `${mobilePositionX ?? MOBILE_BANNER_DEFAULT_X}% ${mobilePositionY ?? MOBILE_BANNER_DEFAULT_Y}%`;
}
