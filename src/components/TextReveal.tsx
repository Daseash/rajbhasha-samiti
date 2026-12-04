import React, { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { cn } from "../lib/utils";

export interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
  splitBy?: "words" | "characters";
  staggerDelay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  as = "p",
  splitBy = "words",
  staggerDelay = 0.05,
  duration = 0.75,
  once = true,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "100px 0px -20px 0px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      filter: "blur(8px)",
      y: 10,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const words = splitBy === "words" ? text.split(/\s+/) : text.split("");
  const MotionTag = (motion as Record<string, any>)[as] || motion.p;

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className={cn(className)}
    >
      {splitBy === "words"
        ? words.map((word, i) => (
            <React.Fragment key={i}>
              <motion.span
                variants={itemVariants}
                className="inline-block whitespace-nowrap will-change-[filter,opacity,transform]"
              >
                {word}
              </motion.span>
              {i < words.length - 1 && " "}
            </React.Fragment>
          ))
        : words.map((char, i) => (
            <motion.span
              key={i}
              variants={itemVariants}
              className="inline-block will-change-[filter,opacity,transform]"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
    </MotionTag>
  );
};

export default TextReveal;
