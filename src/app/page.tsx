import Hero from "@/components/sections/Hero";
import AirportSection from "@/components/sections/AirportSection";
import Services from "@/components/sections/Services";
import Destinations from "@/components/sections/Destinations";
import Fleet from "@/components/sections/Fleet";
import WhyUs from "@/components/sections/WhyUs";
import HowToBook from "@/components/sections/HowToBook";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <AirportSection />
      <Services />
      <Destinations />
      <Fleet />
      <WhyUs />
      <HowToBook />
      <Reviews />
      <Faq id="faq" />
      <FinalCta id="contact" />
    </>
  );
}
