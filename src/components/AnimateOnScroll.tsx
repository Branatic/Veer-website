import React, { useEffect, useRef, useState } from 'react';

type AnimateOnScrollProps = {
  children: React.ReactNode;
  className?: string;
  animationClass?: string;
  rootMargin?: string;
};

export default function AnimateOnScroll({
  children,
  className = '',
  animationClass = 'animate-fade-in',
  rootMargin = '0px 0px -10% 0px',
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin, threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      className={`${visible ? animationClass : 'opacity-0 translate-y-4'} transition-elegant ${className}`}
    >
      {children}
    </div>
  );
}
