import { Watch, Smartphone, Bluetooth, Wifi } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const devices = [
  { name: "Apple Watch", desc: "Heart rate, ECG, SpO2, sleep data", icon: Watch },
  { name: "Fitbit / Garmin", desc: "Activity, stress, body temperature", icon: Watch },
  { name: "Smart Rings", desc: "HRV, skin temperature, movement", icon: Bluetooth },
  { name: "CGM Devices", desc: "Continuous glucose monitoring data", icon: Wifi },
];

const WearableIntegration = () => (
  <section id="wearables" className="section-padding bg-card border-y border-border/50">
    <div className="section-container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal delay={0.1}>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&h=500&fit=crop"
              alt="Smart wearable health device"
              className="rounded-2xl shadow-2xl w-full object-cover"
              loading="lazy"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-4">Wearable Integration</p>
          <h2 className="section-title text-foreground mb-4">Connected Health Ecosystem</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Seamlessly sync data from 40+ wearable devices for continuous health monitoring and enhanced diagnostic accuracy.
          </p>
          <div className="space-y-4">
            {devices.map((d) => (
              <div key={d.name} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-secondary/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <d.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default WearableIntegration;
