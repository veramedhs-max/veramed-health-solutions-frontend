// src/components/ScrollToTop.tsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface ScrollLocationState {
  skipScrollToTop?: boolean;
}

const ScrollToTop = () => {
  const { pathname, state } = useLocation();
  const skipScrollToTop = Boolean(
    (state as ScrollLocationState | null)?.skipScrollToTop
  );

  useEffect(() => {
    if (skipScrollToTop) return;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, skipScrollToTop]);

  return null;
};

export default ScrollToTop;
