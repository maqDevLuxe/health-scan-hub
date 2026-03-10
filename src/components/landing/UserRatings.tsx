import { Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reviews = [
  { name: "Dr. Sarah Chen", role: "Cardiologist, Mayo Clinic", rating: 5, text: "The diagnostic accuracy is remarkable. I use MedScan AI as a second opinion tool and it has caught conditions I nearly missed.", avatar: "SC" },
  { name: "James Rodriguez", role: "Patient, California", rating: 5, text: "Detected an irregular heart rhythm from my Apple Watch data. The immediate telehealth consult saved my life — literally.", avatar: "JR" },
  { name: "Dr. Emily Watson", role: "Family Medicine, NHS", rating: 5, text: "Finally an AI diagnostic tool that understands clinical workflow. The doctor handoff reports are comprehensive and actionable.", avatar: "EW" },
  { name: "Michael Park", role: "Patient, Seoul", rating: 4, text: "Incredibly fast symptom scanning. Had my results in 20 seconds and was connected to a specialist within the hour.", avatar: "MP" },
];

const UserRatings = () => (
  <section id="reviews" className="section-padding">
    <div className="section-container">
      <ScrollReveal>
        <p className="text-center text-sm font-semibold text-primary tracking-widest uppercase mb-4">User Ratings</p>
        <h2 className="section-title text-center text-foreground mb-4">Trusted by Patients & Physicians</h2>
        <p className="section-subtitle text-center mb-16">Hear from healthcare professionals and patients using MedScan AI.</p>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 gap-6">
        {reviews.map((r, i) => (
          <ScrollReveal key={r.name} delay={i * 0.1}>
            <div className="glass-card p-7 hover:shadow-xl transition-shadow">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`w-4 h-4 ${j < r.rating ? "text-amber-400 fill-amber-400" : "text-border"}`} />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-5 italic">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold">{r.avatar}</div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default UserRatings;
