import Navbar from "@/components/Navbar";
import Hero from "@/components/hero/Hero";
import HeroStage from "@/components/hero/HeroStage";
import About from "@/components/About";
import Products from "@/components/products/Products";
import Benefits from "@/components/Benefits";
import ScrollMarquee from "@/components/ScrollMarquee";
import Impact from "@/components/Impact";
import Outcomes from "@/components/Outcomes";
import Faqs from "@/components/Faqs";
import Footer from "@/components/Footer";
import FinalCta from "@/components/FinalCta";
import ScrollFlight from "@/components/ScrollFlight";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroStage>
        <Hero />
        <About />
      </HeroStage>
      <Products />
      <Benefits />
      <ScrollMarquee />
      <Impact />
      <Outcomes />
      <FinalCta />
      <Faqs />
      <Footer />
      <ScrollFlight />
      <Motion />
    </main>
  );
}
