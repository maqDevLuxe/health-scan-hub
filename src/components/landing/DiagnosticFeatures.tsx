import { Brain, Scan, HeartPulse, Pill, Stethoscope, Activity } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const features = [
  { icon: Scan, title: "Symptom Scanner", desc: "Describe or photograph symptoms for instant AI-powered analysis and differential diagnosis." },
  { icon: Brain, title: "Neural Diagnosis", desc: "Deep learning models trained on 50M+ clinical cases to identify conditions with 97% accuracy." },
  { icon: HeartPulse, title: "Vitals Monitoring", desc: "Real-time heart rate, SpO2, and blood pressure tracking with anomaly detection." },
  { icon: Pill, title: "Medication Checker", desc: "Cross-reference prescriptions for interactions, contraindications, and dosage verification." },
  { icon: Stethoscope, title: "Specialist Matching", desc: "AI-recommended specialist referrals based on diagnosis confidence and severity scoring." },
  { icon: Activity, title: "Health Timeline", desc: "Comprehensive longitudinal health tracking with trend analysis and predictive alerts." },
];

const DiagnosticFeatures = () => (
  <section id="features" className="section-padding">
    <div className="section-container">
      <ScrollReveal>
        <p className="text-center text-sm font-semibold text-primary tracking-widest uppercase mb-4">Diagnostic Features</p>
        <h2 className="section-title text-center text-foreground mb-4">Comprehensive Health Intelligence</h2>
        <p className="section-subtitle text-center mb-16">Six core diagnostic modules powered by medical-grade artificial intelligence.</p>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <ScrollReveal key={f.title} delay={i * 0.08}>
            <div className="glass-card p-7 group hover:shadow-xl transition-all hover:-translate-y-1 duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default DiagnosticFeatures;
