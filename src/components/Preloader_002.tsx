import React, { useEffect, useState } from 'react';
import { motion, type Variants } from 'framer-motion';

// Exactly 3 names requested: राजभाषा समिति -> भारतीय प्रौद्योगिकी संस्थान इंदौर -> स्वागत
const words = [
  "राजभाषा समिति",
  "भारतीय प्रौद्योगिकी संस्थान इंदौर",
  "स्वागत"
];

const opacity: Variants = {
  initial: {
    opacity: 0
  },
  enter: {
    opacity: 1,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

const slideUp: Variants = {
  initial: {
    top: 0
  },
  exit: {
    top: "-100vh",
    transition: { 
      duration: 1.1, 
      ease: [0.65, 0, 0.35, 1] as const, 
      delay: 0.2 
    }
  }
};

export const Preloader_002: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (index === words.length - 1) return;
    const timeout = setTimeout(() => {
      setIndex(prev => prev + 1);
    }, 750);
    return () => clearTimeout(timeout);
  }, [index]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const curve: Variants = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] as const }
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] as const, delay: 0.3 }
    }
  };

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141516] cursor-wait overflow-hidden pointer-events-auto"
      style={{ height: "100vh", width: "100vw" }}
    >
      {dimension.width > 0 && (
        <>
          {/* Centered Typography Word Transition */}
          <motion.div
            key={index}
            variants={opacity}
            initial="initial"
            animate="enter"
            className="flex items-center text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-heading-main font-bold z-10 px-6 text-center select-none"
          >
            {/* Glowing Saffron/Crimson Status Dot */}
            <span className="w-3 h-3 sm:w-4 sm:h-4 bg-[#801818] rounded-full mr-3 sm:mr-5 animate-pulse inline-block shadow-[0_0_16px_#c22d2d] shrink-0" />
            <span>{words[index]}</span>
          </motion.div>

          {/* Curved SVG Bottom Mask */}
          <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-none fill-[#141516]">
            <motion.path
              variants={curve}
              initial="initial"
              exit="exit"
            />
          </svg>
        </>
      )}
    </motion.div>
  );
};
