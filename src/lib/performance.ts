/**
 * Performance optimization utilities for Manala & Co website
 * Implements best practices for image loading, code splitting, and runtime performance
 */

/**
 * Image optimization configuration
 * Use with Next.js Image component for optimal performance
 */
export const IMAGE_SIZES = {
  // Hero carousel and large displays
  hero: {
    desktop: 1600,
    mobile: 800,
    srcSet: '(max-width: 768px) 800px, 1600px',
  },
  // Team member cards
  teamCard: {
    desktop: 600,
    mobile: 400,
    srcSet: '(max-width: 768px) 400px, 600px',
  },
  // Section backgrounds
  background: {
    desktop: 2000,
    mobile: 1000,
    srcSet: '(max-width: 768px) 1000px, 2000px',
  },
  // Small icons and thumbnails
  thumbnail: {
    size: 200,
    srcSet: '200px',
  },
};

/**
 * Memoization helper for expensive computations
 * Caches results based on dependency array
 */
export function createMemoizedSelector<T, R>(
  selector: (data: T) => R,
  isEqual?: (a: R, b: R) => boolean
) {
  let lastData: T | undefined;
  let lastResult: R | undefined;

  return (data: T): R => {
    if (lastData !== data) {
      lastData = data;
      const newResult = selector(data);
      if (!isEqual || !lastResult || !isEqual(newResult, lastResult)) {
        lastResult = newResult;
      }
    }
    return lastResult!;
  };
}

/**
 * Debounce hook for performance-critical event handlers
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeoutId);
      func(...args);
    };

    clearTimeout(timeoutId);
    timeoutId = setTimeout(later, wait);
  };
}

/**
 * Intersection Observer helper for lazy loading
 * Triggers callback when element becomes visible
 */
export function observeElement(
  element: Element | null,
  callback: (isVisible: boolean) => void,
  threshold = 0.25
): (() => void) | null {
  if (!element || typeof IntersectionObserver === 'undefined') {
    return null;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      callback(entry.isIntersecting);
    },
    { threshold }
  );

  observer.observe(element);

  return () => {
    observer.unobserve(element);
    observer.disconnect();
  };
}

/**
 * Request animation frame helper for smooth animations
 * Ensures animation frame is cancelled on cleanup
 */
export function scheduleAnimationFrame(
  callback: (timestamp: number) => void
): (() => void) {
  let frameId: number | null = null;

  const wrappedCallback = (timestamp: number) => {
    callback(timestamp);
    frameId = null;
  };

  frameId = requestAnimationFrame(wrappedCallback);

  return () => {
    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
  };
}

/**
 * Web Vitals tracking helper
 * Monitors Core Web Vitals: LCP, FID, CLS
 */
export function trackWebVitals(
  callback: (metric: {
    name: 'LCP' | 'FID' | 'CLS';
    value: number;
    timestamp: number;
  }) => void
) {
  // Largest Contentful Paint
  if ('PerformanceObserver' in window) {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        callback({
          name: 'LCP',
          value: lastEntry.renderTime || lastEntry.loadTime,
          timestamp: lastEntry.startTime,
        });
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // Cumulative Layout Shift
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            callback({
              name: 'CLS',
              value: (entry as any).value,
              timestamp: entry.startTime,
            });
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (error) {
      console.warn('Web Vitals tracking not available:', error);
    }
  }
}

/**
 * Preload resource for better performance
 */
export function preloadResource(
  href: string,
  type: 'script' | 'style' | 'image' = 'script'
) {
  if (typeof document === 'undefined') return;

  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = type;
  link.href = href;

  if (type === 'image') {
    link.imagesrcset = href;
  }

  document.head.appendChild(link);
}

/**
 * Cancel automatic animations on reduced-motion preference
 */
export function getAnimationDuration(
  duration: number,
  prefersReducedMotion: boolean
): number {
  return prefersReducedMotion ? 0 : duration;
}
