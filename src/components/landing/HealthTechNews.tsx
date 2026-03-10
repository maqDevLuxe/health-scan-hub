import { ArrowUpRight, Calendar } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const articles = [
  {
    title: "MedScan AI Achieves 98.1% Accuracy in Respiratory Diagnostics",
    date: "Mar 2, 2026",
    category: "Research",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=250&fit=crop",
  },
  {
    title: "FDA Releases New Guidelines for AI-Powered Clinical Decision Support",
    date: "Feb 18, 2026",
    category: "Regulatory",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=250&fit=crop",
  },
  {
    title: "How Wearable Data is Revolutionizing Preventive Healthcare",
    date: "Feb 5, 2026",
    category: "Industry",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&h=250&fit=crop",
  },
];

const HealthTechNews = () => (
  <section className="section-padding">
    <div className="section-container">
      <ScrollReveal>
        <p className="text-center text-sm font-semibold text-primary tracking-widest uppercase mb-4">Health Tech News</p>
        <h2 className="section-title text-center text-foreground mb-4">Latest in Medical AI</h2>
        <p className="section-subtitle text-center mb-16">Stay informed on the latest developments in AI diagnostics and digital health.</p>
      </ScrollReveal>
      <div className="grid md:grid-cols-3 gap-8">
        {articles.map((a, i) => (
          <ScrollReveal key={a.title} delay={i * 0.1}>
            <article className="glass-card overflow-hidden group hover:shadow-xl transition-all cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-md">{a.category}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" /> {a.date}</span>
                </div>
                <h3 className="font-display font-semibold text-foreground leading-snug mb-3 group-hover:text-primary transition-colors">{a.title}</h3>
                <span className="text-sm text-primary font-medium inline-flex items-center gap-1">Read More <ArrowUpRight className="w-3.5 h-3.5" /></span>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default HealthTechNews;
