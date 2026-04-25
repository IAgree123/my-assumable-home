// src/hooks/useInView.tsx
import { useEffect, useRef, useState } from "react";

type UseInViewOptions = IntersectionObserverInit & {
  once?: boolean;
};

export default function useInView<T extends HTMLElement = HTMLElement>(
  { once = true, threshold = 0.15, ...options }: UseInViewOptions = {}
): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) observer.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, { threshold, ...options });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [once, options.root, options.rootMargin, threshold]);

  return [ref, inView];
}
