import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AreasOfExpertise from "@/components/AreasOfExpertise";
import WhyChooseUs from "@/components/WhyChooseUs";
import CriticalCare from "@/components/CriticalCare";
import OurHospital from "@/components/OurHospital";
import Recognised from "@/components/Recognised";
import VoicesOfTrust from "@/components/VoicesOfTrust";
import Certifications from "@/components/Certifications";
import FAQ from "@/components/FAQ";
import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AreasOfExpertise />
        <WhyChooseUs />
        <CriticalCare />
        <OurHospital />
        {/* <Recognised /> */}
        <VoicesOfTrust />
        <Certifications />
        <FAQ />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
