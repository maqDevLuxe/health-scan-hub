import { Zap, Clock, BarChart3, Server } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const metrics = [
  { icon: Zap, value: "<30s", label: "Average Scan Time" },
  { icon: Clock, value: "99.97%", label: "Uptime SLA" },
  { icon: BarChart3, value: "2.1ms", label: "API Response" },
  { icon: Server, value: "6", label: "Global Data Centers" },
];

const CountUp = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let frame: number;
    const duration = 2000;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, end]);

  return (
    <motion.span
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true }}
    >
      {count.toLocaleString()}{suffix}
    </motion.span>
  );
};

const SpeedMetrics = () => (
  <section className="section-padding">
    <div className="section-container">
      <ScrollReveal>
        <p className="text-center text-sm font-semibold text-primary tracking-widest uppercase mb-4">Speed & Precision</p>
        <h2 className="section-title text-center text-foreground mb-4">Built for Clinical Speed</h2>
        <p className="section-subtitle text-center mb-16">Enterprise-grade infrastructure ensuring rapid, reliable diagnostics worldwide.</p>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <ScrollReveal key={m.label} delay={i * 0.1}>
            <div className="glass-card p-7 text-center metric-glow hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 mx-auto mb-5 flex items-center justify-center">
                <m.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="font-display text-3xl font-bold gradient-text mb-2">{m.value}</p>
              <p className="text-sm text-muted-foreground">{m.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export { CountUp };
export default SpeedMetrics;
