"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type MotionSectionProps = PropsWithChildren<{
  className?: string;
  id?: string;
}>;

export function MotionSection({ children, className, id }: MotionSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      id={id}
      className={cn(className)}
    >
      {children}
    </motion.section>
  );
}
