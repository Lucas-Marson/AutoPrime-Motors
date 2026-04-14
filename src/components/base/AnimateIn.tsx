import { useInView } from '@/hooks/useInView';

type AnimationType = 'fade-up' | 'fade-in' | 'scale-in' | 'slide-left' | 'slide-right';

interface AnimateInProps {
  children: React.ReactNode;
  type?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
}

const initialStyles: Record<AnimationType, React.CSSProperties> = {
  'fade-up': { opacity: 0, transform: 'translateY(28px)' },
  'fade-in': { opacity: 0 },
  'scale-in': { opacity: 0, transform: 'scale(0.94)' },
  'slide-left': { opacity: 0, transform: 'translateX(-24px)' },
  'slide-right': { opacity: 0, transform: 'translateX(24px)' },
};

const visibleStyle: React.CSSProperties = {
  opacity: 1,
  transform: 'none',
};

export default function AnimateIn({
  children,
  type = 'fade-up',
  delay = 0,
  duration = 420,
  className = '',
  threshold = 0.1,
}: AnimateInProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold });

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(inView ? visibleStyle : initialStyles[type]),
        transition: `opacity ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
