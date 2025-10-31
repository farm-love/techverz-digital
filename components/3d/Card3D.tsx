'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSpring, animated } from '@react-spring/web';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
}

export function Card3D({ children, className = '' }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const [springProps, setSpringProps] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    config: { mass: 5, tension: 350, friction: 40 },
  }));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setSpringProps({
      rotateX,
      rotateY,
      scale: 1.05,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setSpringProps({
      rotateX: 0,
      rotateY: 0,
      scale: 1,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <animated.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`relative ${className}`}
      style={{
        transform: springProps.rotateX.to(
          (x) =>
            `perspective(1000px) rotateX(${x}deg) rotateY(${springProps.rotateY.get()}deg) scale3d(${springProps.scale.get()}, ${springProps.scale.get()}, ${springProps.scale.get()})`
        ),
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Shine effect */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${springProps.rotateY.get() * 5 + 50}% ${springProps.rotateX.get() * 5 + 50}%, rgba(255,255,255,0.2) 0%, transparent 50%)`,
            transform: 'translateZ(1px)',
          }}
        />
      )}

      {/* Content */}
      <div style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
    </animated.div>
  );
}

