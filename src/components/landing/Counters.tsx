import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import ScrollReveal from "./ScrollReveal";

const CountUp = ({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const duration = 2200;
    const start = performance.now();
    let frame: number;
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, end]);

  return (
    <motion.span
      ref={ref}
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true }}
      className="font-display text-5xl md:text-6xl font-bold gradient-text"
    >
      {prefix}{count.toLocaleString()}{suffix}
    </motion.span>
  );
};

const counters = [
  { end: 12400000, suffix: "+", label: "Scans Processed" },
  { end: 4200, suffix: "+", label: "Conditions Detected" },
  { end: 98, suffix: "%", label: "User Satisfaction" },
  { end: 142, suffix: "", label: "Countries Served" },
];

const Counters = () => (
  <section className="section-padding gradient-primary">
    <div className="section-container">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {counters.map((c, i) => (
          <ScrollReveal key={c.label} delay={i * 0.1}>
            <div>
              <CountUp end={c.end} suffix={c.suffix} />
              <p className="text-primary-foreground/80 mt-3 text-sm font-medium">{c.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Counters;
