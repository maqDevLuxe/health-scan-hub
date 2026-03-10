import { ArrowRight, FileText, UserCheck, Video } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  { icon: FileText, step: "01", title: "AI Generates Report", desc: "Comprehensive diagnostic summary with symptom timeline and confidence scores." },
  { icon: UserCheck, step: "02", title: "Doctor Reviews", desc: "Board-certified physician validates AI findings within 15 minutes." },
  { icon: Video, step: "03", title: "Telehealth Consult", desc: "Optional live video consultation for complex or urgent diagnostic cases." },
];

const DoctorHandoff = () => (
  <section className="section-padding">
    <div className="section-container">
      <ScrollReveal>
        <p className="text-center text-sm font-semibold text-primary tracking-widest uppercase mb-4">Doctor Handoff</p>
        <h2 className="section-title text-center text-foreground mb-4">AI Meets Human Expertise</h2>
        <p className="section-subtitle text-center mb-16">Every critical diagnosis is validated by board-certified physicians.</p>
      </ScrollReveal>
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <ScrollReveal key={s.step} delay={i * 0.15}>
            <div className="relative glass-card p-8 text-center group hover:shadow-xl transition-all">
              <span className="font-display text-6xl font-bold text-primary/10 absolute top-4 right-6">{s.step}</span>
              <div className="w-14 h-14 rounded-2xl gradient-primary mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                <s.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              {i < 2 && (
                <ArrowRight className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/30 z-10" />
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default DoctorHandoff;
