/**
 * Hooks - Barrel Export
 */

// Media queries
export {
  useMediaQuery,
  useIsMobile,
  useIsTablet,
  useIsDesktop,
  useIsSmallScreen,
  useIsMediumScreen,
  useIsLargeScreen,
  usePrefersDarkMode,
  usePrefersReducedMotion,
  usePrefersHighContrast,
  useBreakpoints,
  useIsPortrait,
  useIsLandscape,
  useCanHover,
  useIsTouchDevice,
} from './useMediaQuery'

// Navigation
export {
  useScrollToTop,
  useScrollToTopInstant,
  useScrollRestoration,
  useRouteLoading,
  useNavigateWithLoading,
  RouteLoadingBar,
} from './useNavigation'

// PWA
export {
  usePWA,
  InstallPrompt,
  UpdatePrompt,
} from './usePWA'

// Security
export {
  useSecureForm,
  HoneypotField,
  isHoneypotFilled,
  getCsrfToken,
  withCsrfToken,
  randomDelay,
} from './useSecureForm'


