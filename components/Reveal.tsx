import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  threshold?: number;
  variant?: 'fade-up' | 'mask' | 'blur';
}

export const Reveal: React.FC<RevealProps> = ({ 
  children, 
  className = "", 
  delay = 0, 
  threshold = 0.1,
  variant = 'fade-up'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const getBaseStyle = () => {
    const common = `transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)`;
    
    if (variant === 'mask') {
      return isVisible 
        ? `${common} opacity-100 clip-path-inset-0 scale-100` 
        : `${common} opacity-0 clip-path-inset-full scale-110`;
    }
    
    if (variant === 'blur') {
       return isVisible 
        ? `${common} opacity-100 blur-0 translate-y-0` 
        : `${common} opacity-0 blur-md translate-y-4`;
    }

    // Default: fade-up
    return isVisible 
      ? `${common} opacity-100 translate-y-0` 
      : `${common} opacity-0 translate-y-12`;
  };
  
  // For mask animation, we manipulate inline styles or classes differently
  // Since Tailwind clip-path isn't standard, we use custom inline styles for the mask variant logic if needed,
  // or rely on the classes if we defined them. Here let's stick to transform/opacity for standard.
  
  // Custom Mask logic handling via style
  const style = {
    transitionDelay: `${delay}ms`,
    clipPath: variant === 'mask' ? (isVisible ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)') : undefined,
    transform: variant === 'mask' ? (isVisible ? 'scale(1)' : 'scale(1.1)') : undefined,
  };

  return (
    <div
      ref={ref}
      className={`${getBaseStyle()} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};