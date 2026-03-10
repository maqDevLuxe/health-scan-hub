import { Play } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

const PromoVideo = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="section-padding bg-card border-y border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold text-primary tracking-widest uppercase mb-4">See It In Action</p>
          <h2 className="section-title text-center text-foreground mb-12">Watch MedScan AI Diagnose in Real-Time</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-foreground/5">
            {!playing ? (
              <div className="absolute inset-0 cursor-pointer group" onClick={() => setPlaying(true)}>
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=675&fit=crop"
                  alt="Medical technology demonstration"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-primary-foreground ml-1" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-foreground/5">
                <p className="text-muted-foreground text-lg">Video Player Placeholder</p>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default PromoVideo;
