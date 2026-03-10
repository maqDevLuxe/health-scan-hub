import { Apple, Smartphone, Activity, Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const DownloadCTA = () => (
  <>
    {/* CTA Section */}
    <section id="download" className="section-padding gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "32px 32px"
      }} />
      <div className="section-container relative z-10 text-center">
        <ScrollReveal>
          <h2 className="section-title text-primary-foreground mb-4">Start Your Free Health Scan Today</h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Download MedScan AI and receive your first comprehensive diagnostic scan completely free. No credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="bg-card text-foreground px-7 py-4 rounded-xl font-semibold inline-flex items-center gap-3 hover:bg-card/90 transition-colors shadow-lg">
              <Apple className="w-6 h-6" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground leading-none">Download on the</p>
                <p className="text-sm font-bold leading-tight">App Store</p>
              </div>
            </a>
            <a href="#" className="bg-card text-foreground px-7 py-4 rounded-xl font-semibold inline-flex items-center gap-3 hover:bg-card/90 transition-colors shadow-lg">
              <Smartphone className="w-6 h-6" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground leading-none">Get it on</p>
                <p className="text-sm font-bold leading-tight">Google Play</p>
              </div>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Footer */}
    <footer className="py-16 bg-foreground text-primary-foreground">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              MedScan AI
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              AI-powered health diagnostics trusted by millions of patients and thousands of healthcare professionals worldwide.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Product</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/60">
              <li><a href="#features" className="hover:text-primary-foreground transition-colors">Features</a></li>
              <li><a href="#accuracy" className="hover:text-primary-foreground transition-colors">AI Engine</a></li>
              <li><a href="#wearables" className="hover:text-primary-foreground transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/60">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">HIPAA Notice</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/60">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@medscan.ai</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +1 (800) MED-SCAN</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> San Francisco, CA</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/40">© 2026 MedScan AI Inc. All rights reserved. Not a substitute for professional medical advice.</p>
          <p className="text-xs text-primary-foreground/40">HIPAA Compliant • SOC 2 Type II • ISO 13485</p>
        </div>
      </div>
    </footer>
  </>
);

export default DownloadCTA;
