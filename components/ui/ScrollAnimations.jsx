"use client";

import { useEffect, useRef, useState } from "react";

/* ── Intersection Observer Hook ──────────────── */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/* ── Fade-In Animated Wrapper ────────────────── */
export function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 700,
  distance = "30px",
}) {
  const [ref, inView] = useInView(0.1);

  const dirMap = {
    up: `translateY(${distance})`,
    down: `translateY(-${distance})`,
    left: `translateX(${distance})`,
    right: `translateX(-${distance})`,
    none: "translate(0, 0)",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translate(0, 0)" : dirMap[direction],
        transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Staggered Children (each child animates one by one) ── */
export function StaggerChildren({
  children,
  className = "",
  stagger = 100,
  direction = "up",
  duration = 600,
}) {
  const [ref, inView] = useInView(0.05);

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div
              key={i}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView
                  ? "translateY(0)"
                  : direction === "up"
                  ? "translateY(30px)"
                  : direction === "left"
                  ? "translateX(30px)"
                  : "translateY(30px)",
                transition: `opacity ${duration}ms ease-out ${i * stagger}ms, transform ${duration}ms ease-out ${i * stagger}ms`,
              }}
            >
              {child}
            </div>
          ))
        : children}
    </div>
  );
}

/* ── Scale-In (for cards, images) ────────────── */
export function ScaleIn({
  children,
  className = "",
  delay = 0,
  duration = 600,
}) {
  const [ref, inView] = useInView(0.1);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "scale(1)" : "scale(0.92)",
        transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Counter Animation ───────────────────────── */
export function AnimatedCounter({ value, className = "", duration = 2000 }) {
  const [ref, inView] = useInView(0.5);
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(numericValue / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, numericValue, duration]);

  return (
    <span ref={ref} className={className}>
      {count}{suffix}
    </span>
  );
}
