import { Award, FileCheck, Microscope, ShieldCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const validations = [
  { icon: ShieldCheck, title: "FDA-Informed", desc: "Built following FDA guidance on clinical decision support software." },
  { icon: Microscope, title: "Peer-Reviewed", desc: "Core algorithms validated in 12+ peer-reviewed medical journals." },
  { icon: FileCheck, title: "CE Marked", desc: "Certified for clinical use across European Union member states." },
  { icon: Award, title: "ISO 13485", desc: "Quality management system certified for medical device standards." },
];

const MedicalValidations = () => (
  <section className="section-padding bg-card border-y border-border/50">
    <div className="section-container">
      <ScrollReveal>
        <p className="text-center text-sm font-semibold text-primary tracking-widest uppercase mb-4">Medical Validations</p>
        <h2 className="section-title text-center text-foreground mb-4">Clinically Trusted & Certified</h2>
        <p className="section-subtitle text-center mb-16">Our diagnostic algorithms meet the highest standards in medical technology.</p>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {validations.map((v, i) => (
          <ScrollReveal key={v.title} delay={i * 0.1}>
            <div className="glass-card p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 rounded-2xl gradient-primary mx-auto mb-5 flex items-center justify-center group-hover:scale-110 transition-transform">
                <v.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default MedicalValidations;
