import { Lock, Eye, Database, Key } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const features = [
  { icon: Lock, title: "End-to-End Encryption", desc: "AES-256 encryption for all data in transit and at rest." },
  { icon: Eye, title: "Zero-Knowledge Architecture", desc: "We never access your raw health data — only encrypted AI models process it." },
  { icon: Database, title: "SOC 2 Type II", desc: "Annual third-party audits verify our security controls and data handling." },
  { icon: Key, title: "Access Controls", desc: "Role-based access with multi-factor authentication for all clinical data." },
];

const HIPAACompliance = () => (
  <section id="compliance" className="section-padding bg-card border-y border-border/50">
    <div className="section-container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-4">HIPAA Compliance</p>
          <h2 className="section-title text-foreground mb-4">Your Data, Fully Protected</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            MedScan AI exceeds HIPAA requirements with military-grade encryption and zero-knowledge privacy architecture.
          </p>
          <div className="space-y-5">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <img
            src="https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=500&fit=crop"
            alt="Secure medical data infrastructure"
            className="rounded-2xl shadow-2xl w-full object-cover"
            loading="lazy"
          />
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default HIPAACompliance;
