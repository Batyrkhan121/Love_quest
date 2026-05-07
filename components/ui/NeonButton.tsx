"use client";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "danger";
  children: React.ReactNode;
}

export function NeonButton({ children, className, variant = "primary", ...props }: NeonButtonProps) {
  const baseStyles = "px-8 py-4 font-headline font-bold text-sm tracking-widest uppercase rounded-xl transition-all relative overflow-hidden flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary text-white shadow-[0_0_25px_rgba(255,0,229,0.4)] hover:shadow-[0_0_40px_rgba(255,0,229,0.6)]",
    secondary: "bg-secondary text-white shadow-[0_0_25px_rgba(112,0,255,0.4)] hover:shadow-[0_0_40px_rgba(112,0,255,0.6)]",
    danger: "bg-danger text-white shadow-[0_0_25px_rgba(255,59,59,0.4)] hover:shadow-[0_0_40px_rgba(255,59,59,0.6)]",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity z-0" />
    </motion.button>
  );
}
