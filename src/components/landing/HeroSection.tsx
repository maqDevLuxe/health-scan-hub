import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(hsl(var(--medical-blue)) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
              <Shield className="w-3.5 h-3.5" /> FDA-Informed AI Diagnostics
            </div>
            <h1 className="section-title text-foreground leading-[1.1] mb-6">
              AI-Powered Health
              <br />
              <span className="gradient-text">Diagnostics</span> at
              <br />
              Your Fingertips
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Scan symptoms, analyze vitals, and receive clinically-validated diagnostic insights in under 30 seconds — powered by medical-grade AI.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#download" className="gradient-primary text-primary-foreground px-7 py-3.5 rounded-xl font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                Start Free Scan <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#features" className="border border-border text-foreground px-7 py-3.5 rounded-xl font-semibold hover:bg-secondary transition-colors">
                See How It Works
              </a>
            </div>
            <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-accent" /> 30-second results</span>
              <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-primary" /> HIPAA Compliant</span>
            </div>
          </motion.div>

          {/* Right - Phone mockup with scanning UI */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 md:w-80">
              {/* Phone frame */}
              <div className="relative bg-foreground rounded-[2.5rem] p-3 shadow-2xl">
                <div className="bg-card rounded-[2rem] overflow-hidden relative" style={{ aspectRatio: "9/19" }}>
                  {/* Scanning UI mockup */}
                  <div className="absolute inset-0 flex flex-col">
                    {/* Status bar */}
                    <div className="px-6 pt-4 pb-2 flex justify-between items-center text-xs text-muted-foreground">
                      <span className="font-medium">MedScan AI</span>
                      <span className="text-accent font-semibold">● Live</span>
                    </div>

                    {/* Body outline area */}
                    <div className="flex-1 relative mx-4 my-2 rounded-2xl bg-secondary/50 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 mx-auto rounded-full border-2 border-primary/30 flex items-center justify-center mb-3">
                          <div className="w-12 h-12 rounded-full gradient-primary opacity-20 pulse-ring" />
                        </div>
                        <p className="text-xs font-medium text-foreground">Scanning Region</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Upper Respiratory</p>
                      </div>
                      {/* Scan line */}
                      <div className="scan-line" />
                    </div>

                    {/* Results cards */}
                    <div className="px-4 pb-6 space-y-2">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.4 }}
                        className="bg-card border border-border rounded-xl p-3 flex items-center gap-3"
                      >
                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-accent" />
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold text-foreground">Symptom Match: 94%</p>
                          <p className="text-[9px] text-muted-foreground">3 conditions identified</p>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.3, duration: 0.4 }}
                        className="bg-card border border-border rounded-xl p-3 flex items-center gap-3"
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-primary" />
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold text-foreground">Risk Level: Low</p>
                          <p className="text-[9px] text-muted-foreground">Confidence: 97.2%</p>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.4 }}
                className="absolute -left-8 top-1/3 glass-card px-4 py-2.5 flex items-center gap-2 shadow-xl"
              >
                <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
                  <Zap className="w-3 h-3 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-foreground">AI Engine</p>
                  <p className="text-[8px] text-muted-foreground">Processing...</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
