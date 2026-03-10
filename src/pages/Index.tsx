import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import MedicalValidations from "@/components/landing/MedicalValidations";
import DiagnosticFeatures from "@/components/landing/DiagnosticFeatures";
import AIAccuracyEngine from "@/components/landing/AIAccuracyEngine";
import SpeedMetrics from "@/components/landing/SpeedMetrics";
import WearableIntegration from "@/components/landing/WearableIntegration";
import DoctorHandoff from "@/components/landing/DoctorHandoff";
import PromoVideo from "@/components/landing/PromoVideo";
import Counters from "@/components/landing/Counters";
import HealthTechNews from "@/components/landing/HealthTechNews";
import HIPAACompliance from "@/components/landing/HIPAACompliance";
import UserRatings from "@/components/landing/UserRatings";
import DownloadCTA from "@/components/landing/DownloadCTA";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <MedicalValidations />
    <DiagnosticFeatures />
    <AIAccuracyEngine />
    <SpeedMetrics />
    <WearableIntegration />
    <DoctorHandoff />
    <PromoVideo />
    <Counters />
    <HealthTechNews />
    <HIPAACompliance />
    <UserRatings />
    <DownloadCTA />
  </div>
);

export default Index;
