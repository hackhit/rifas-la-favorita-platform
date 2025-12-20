'use client';

import { ReactNode, useRef, useCallback } from 'react';
import { Swiper, SwiperSlide, SwiperRef } from 'swiper/react';
import { 
  Navigation, 
  Pagination, 
  Autoplay, 
  EffectFade, 
  EffectCube, 
  EffectCoverflow,
  Thumbs,
  FreeMode,
  Keyboard,
  Mousewheel,
  A11y
} from 'swiper/modules';
import type { SwiperOptions } from 'swiper/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/effect-cube';
import 'swiper/css/effect-coverflow';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';

// ============================================
// Types
// ============================================

export interface CarouselProps {
  /** Slides to display */
  children: ReactNode[];
  /** Number of slides per view */
  slidesPerView?: number | 'auto';
  /** Space between slides (px) */
  spaceBetween?: number;
  /** Show navigation arrows */
  navigation?: boolean;
  /** Show pagination dots */
  pagination?: boolean | 'bullets' | 'progressbar' | 'fraction';
  /** Enable autoplay */
  autoplay?: boolean | { delay: number; disableOnInteraction?: boolean };
  /** Enable loop */
  loop?: boolean;
  /** Effect type */
  effect?: 'slide' | 'fade' | 'cube' | 'coverflow';
  /** Responsive breakpoints */
  breakpoints?: SwiperOptions['breakpoints'];
  /** Center active slide */
  centeredSlides?: boolean;
  /** Enable free mode (momentum scrolling) */
  freeMode?: boolean;
  /** Enable keyboard control */
  keyboard?: boolean;
  /** Enable mousewheel control */
  mousewheel?: boolean;
  /** Speed of transition (ms) */
  speed?: number;
  /** Initial slide index */
  initialSlide?: number;
  /** Custom class for wrapper */
  className?: string;
  /** Slide class */
  slideClassName?: string;
  /** On slide change callback */
  onSlideChange?: (index: number) => void;
  /** Arrow style variant */
  arrowStyle?: 'default' | 'minimal' | 'circle';
  /** Pagination style */
  paginationStyle?: 'default' | 'dark' | 'amber';
  /** Touch enabled */
  touchEnabled?: boolean;
  /** Grab cursor */
  grabCursor?: boolean;
}

// ============================================
// Main Carousel Component
// ============================================

/**
 * Carousel component powered by Swiper
 * 
 * @example
 * <Carousel navigation pagination autoplay>
 *   <div>Slide 1</div>
 *   <div>Slide 2</div>
 *   <div>Slide 3</div>
 * </Carousel>
 * 
 * @example
 * <Carousel 
 *   slidesPerView={3}
 *   spaceBetween={20}
 *   breakpoints={{
 *     640: { slidesPerView: 1 },
 *     768: { slidesPerView: 2 },
 *     1024: { slidesPerView: 3 },
 *   }}
 * >
 *   {items.map(item => <Card key={item.id} {...item} />)}
 * </Carousel>
 */
export function Carousel({
  children,
  slidesPerView = 1,
  spaceBetween = 0,
  navigation = false,
  pagination = false,
  autoplay = false,
  loop = false,
  effect = 'slide',
  breakpoints,
  centeredSlides = false,
  freeMode = false,
  keyboard = true,
  mousewheel = false,
  speed = 500,
  initialSlide = 0,
  className = '',
  slideClassName = '',
  onSlideChange,
  arrowStyle = 'default',
  paginationStyle = 'amber',
  touchEnabled = true,
  grabCursor = true,
}: CarouselProps) {
  const swiperRef = useRef<SwiperRef>(null);

  const handlePrev = useCallback(() => {
    swiperRef.current?.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    swiperRef.current?.swiper.slideNext();
  }, []);

  // Configure modules
  const modules = [A11y];
  if (navigation) modules.push(Navigation);
  if (pagination) modules.push(Pagination);
  if (autoplay) modules.push(Autoplay);
  if (effect === 'fade') modules.push(EffectFade);
  if (effect === 'cube') modules.push(EffectCube);
  if (effect === 'coverflow') modules.push(EffectCoverflow);
  if (freeMode) modules.push(FreeMode);
  if (keyboard) modules.push(Keyboard);
  if (mousewheel) modules.push(Mousewheel);

  // Arrow styles
  const arrowClasses = {
    default: 'w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20',
    minimal: 'w-10 h-10 bg-transparent text-white hover:text-amber-500',
    circle: 'w-14 h-14 bg-amber-500 text-black hover:bg-amber-400 shadow-lg shadow-amber-500/30',
  };

  // Pagination styles
  const paginationClasses = {
    default: '[--swiper-pagination-color:#fff] [--swiper-pagination-bullet-inactive-color:#fff] [--swiper-pagination-bullet-inactive-opacity:0.3]',
    dark: '[--swiper-pagination-color:#000] [--swiper-pagination-bullet-inactive-color:#000] [--swiper-pagination-bullet-inactive-opacity:0.3]',
    amber: '[--swiper-pagination-color:#f59e0b] [--swiper-pagination-bullet-inactive-color:#fff] [--swiper-pagination-bullet-inactive-opacity:0.3]',
  };

  return (
    <div className={`relative group ${className} ${paginationClasses[paginationStyle]}`}>
      <Swiper
        ref={swiperRef}
        modules={modules}
        slidesPerView={slidesPerView}
        spaceBetween={spaceBetween}
        loop={loop}
        speed={speed}
        initialSlide={initialSlide}
        centeredSlides={centeredSlides}
        freeMode={freeMode}
        keyboard={keyboard ? { enabled: true } : false}
        mousewheel={mousewheel}
        grabCursor={grabCursor}
        allowTouchMove={touchEnabled}
        effect={effect}
        breakpoints={breakpoints}
        autoplay={
          autoplay
            ? typeof autoplay === 'object'
              ? autoplay
              : { delay: 5000, disableOnInteraction: false }
            : false
        }
        pagination={
          pagination
            ? {
                clickable: true,
                type: typeof pagination === 'string' ? pagination : 'bullets',
              }
            : false
        }
        navigation={navigation ? { enabled: true } : false}
        onSlideChange={(swiper) => onSlideChange?.(swiper.realIndex)}
        className="w-full"
      >
        {children.map((child, index) => (
          <SwiperSlide key={index} className={slideClassName}>
            {child}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Arrows */}
      {navigation && (
        <>
          <button
            onClick={handlePrev}
            className={`
              absolute left-4 top-1/2 -translate-y-1/2 z-10 rounded-full
              flex items-center justify-center transition-all
              opacity-0 group-hover:opacity-100
              disabled:opacity-30 disabled:cursor-not-allowed
              ${arrowClasses[arrowStyle]}
            `}
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className={`
              absolute right-4 top-1/2 -translate-y-1/2 z-10 rounded-full
              flex items-center justify-center transition-all
              opacity-0 group-hover:opacity-100
              disabled:opacity-30 disabled:cursor-not-allowed
              ${arrowClasses[arrowStyle]}
            `}
            aria-label="Siguiente slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}
    </div>
  );
}

// ============================================
// Preset Carousel Variants
// ============================================

interface PresetCarouselProps extends Omit<CarouselProps, 'effect'> {}

/**
 * Hero carousel with fade effect
 */
export function HeroCarousel({ children, ...props }: PresetCarouselProps) {
  return (
    <Carousel
      {...props}
      effect="fade"
      loop
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      navigation
      pagination="bullets"
      arrowStyle="circle"
    >
      {children}
    </Carousel>
  );
}

/**
 * Product/Card carousel with multiple slides
 */
export function CardCarousel({ children, ...props }: PresetCarouselProps) {
  return (
    <Carousel
      {...props}
      slidesPerView={1}
      spaceBetween={24}
      navigation
      pagination
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
    >
      {children}
    </Carousel>
  );
}

/**
 * Testimonial carousel centered with coverflow effect
 */
export function TestimonialCarousel({ children, ...props }: PresetCarouselProps) {
  return (
    <Carousel
      {...props}
      effect="coverflow"
      centeredSlides
      loop
      slidesPerView="auto"
      navigation
      pagination
    >
      {children}
    </Carousel>
  );
}

/**
 * Thumbnail gallery carousel
 */
export function GalleryCarousel({ children, ...props }: PresetCarouselProps) {
  return (
    <Carousel
      {...props}
      slidesPerView={4}
      spaceBetween={12}
      freeMode
      breakpoints={{
        320: { slidesPerView: 3 },
        640: { slidesPerView: 4 },
        1024: { slidesPerView: 6 },
      }}
    >
      {children}
    </Carousel>
  );
}

/**
 * Auto-scrolling logo/partner carousel
 */
export function LogoCarousel({ children, ...props }: PresetCarouselProps) {
  return (
    <Carousel
      {...props}
      slidesPerView="auto"
      spaceBetween={48}
      loop
      autoplay={{ delay: 2000, disableOnInteraction: false }}
      speed={3000}
      freeMode
      grabCursor={false}
    >
      {children}
    </Carousel>
  );
}

// ============================================
// Export Swiper for advanced usage
// ============================================

export { Swiper, SwiperSlide, Thumbs, FreeMode };
