import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const VARIANT_CLASSES = {
  up: "reveal",
  left: "reveal-left",
  right: "reveal-right",
};

export default function RevealOnScroll({
  children,
  delay = 0,
  variant = "up",
  className = "",
}) {
  const { ref, isVisible } = useScrollReveal();
  const baseClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.up;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${baseClass} ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
