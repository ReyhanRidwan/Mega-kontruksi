import { useEffect } from 'react';

interface ScrollToTopProps {
  trigger: string; // The current route or active state identifier
}

export default function ScrollToTop({ trigger }: ScrollToTopProps) {
  useEffect(() => {
    // Scroll to the absolute top of the page smoothly on route change
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [trigger]);

  return null;
}
