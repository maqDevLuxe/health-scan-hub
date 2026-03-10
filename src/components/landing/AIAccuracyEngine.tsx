import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const accuracyData = [
  { label: "General Diagnostics", pct: 97.2 },
  { label: "Dermatological Analysis", pct: 95.8 },
  { label: "Respiratory Conditions", pct: 98.1 },
  { label: "Cardiovascular Risk", pct: 96.5 },
];

const AIAccuracyEngine = () => (
  <section id="accuracy" className="section-padding bg-card border-y border-border/50">
    <div className="section-container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-4">AI Accuracy Engine</p>
          <h2 className="section-title text-foreground mb-4">Medical-Grade Precision</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Our proprietary neural network architecture is trained on over 50 million anonymized clinical records, continuously validated against peer-reviewed diagnostic criteria.
          </p>
          <div className="space-y-6">
            {accuracyData.map((d, i) => (
              <div key={d.label}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{d.label}</span>
                  <span className="text-sm font-bold text-primary">{d.pct}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${d.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: "easeOut" }}
                    className="h-full rounded-full gradient-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=500&fit=crop"
              alt="Medical AI technology visualization"
              className="rounded-2xl shadow-2xl w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-foreground/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass-card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center shrink-0">
                <span className="text-primary-foreground font-bold text-sm">AI</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Neural Network v4.2</p>
                <p className="text-xs text-muted-foreground">12 billion parameters • Updated daily</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default AIAccuracyEngine;
