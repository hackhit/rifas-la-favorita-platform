/**
 * UI Components Library
 * 
 * Central exports for all reusable UI components
 * Import from here for cleaner imports:
 * 
 * @example
 * import { Tooltip, Carousel, Toast } from '@/components/ui'
 */

// Tooltip Components (Tippy.js)
export { 
  Tooltip, 
  InfoTooltip, 
  SuccessTooltip, 
  WarningTooltip, 
  ErrorTooltip,
  Popover,
  ConfirmPopover,
  Tippy,
  type TooltipProps,
  type TooltipTheme,
  type TooltipPlacement,
  type PopoverProps,
  type ConfirmPopoverProps,
} from '../Tooltip';

// Carousel Components (Swiper)
export { 
  Carousel, 
  HeroCarousel, 
  CardCarousel, 
  TestimonialCarousel, 
  GalleryCarousel, 
  LogoCarousel,
  Swiper, 
  SwiperSlide,
  type CarouselProps,
} from '../Carousel';

// Toast Notifications
export { 
  ToastProvider, 
  useToast, 
  ToastDemo,
  type ToastType,
} from '../Toast';

// WhatsApp Widget
export { WhatsAppWidget } from '../WhatsAppWidget';
