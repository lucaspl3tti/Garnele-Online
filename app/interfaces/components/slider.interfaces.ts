import type { Options as SplideOptions } from '@splidejs/splide';
import type { Numberish, ColorVariantsBasic } from '@/types/misc.types';

export interface ClbSliderProperties {
  items: ClbSliderItem[]
  ariaLabelSlider: string
  perPage: Numberish
  perPageMobile?: Numberish
  perPageTablet?: Numberish
  perPageTabletPortrait?: Numberish
  autoplay?: boolean
  controlsAlwaysVisible?: boolean
  controlsTheme?: ColorVariantsBasic
  draggable?: boolean
  gap?: Numberish
  hasTransparentControls?: boolean
  hideArrows?: boolean
  hidePagination?: boolean
  paginationBelow?: boolean
  interval?: Numberish
  rewind?: boolean
  type?: SplideOptions['type'],
  splideOptions?: SplideOptions
}

export interface ClbSliderItem {
  image: {
    src: string
    alt?: string
    srcset?: string
    sizes?: string
  }
}

export interface ClbSliderControlProperties {
  type: 'prev' | 'next'
  disabled?: boolean
  variant?: ColorVariantsBasic
}
