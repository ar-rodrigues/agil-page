import NavBar from "@/components/landing/NavBar";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import LinesSection from "@/components/landing/LinesSection";
import PlatformsSection from "@/components/landing/PlatformsSection";
import ProcessSection from "@/components/landing/ProcessSection";
import ObservatorySection from "@/components/landing/ObservatorySection";
import ScrollReveal from "@/components/landing/ScrollReveal";

import styles from "@/components/landing/landing.module.css";

export default async function Home() {
  return (
    <div className={styles.page}>
      <NavBar />
      <main>
        <HeroSection />
        <LinesSection />
        <PlatformsSection />
        <ObservatorySection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollReveal />
    </div>
  );
}
