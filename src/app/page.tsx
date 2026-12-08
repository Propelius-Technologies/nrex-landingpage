import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StreetBand } from "@/components/sections/StreetBand";
import { Features } from "@/components/sections/Features";
import { Quote } from "@/components/sections/Quote";
import { Business } from "@/components/sections/Business";
import { Faq } from "@/components/sections/Faq";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { CourierMount } from "@/components/CourierMount";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <StreetBand />
        <Features />
        <Quote />
        <Business />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <StickyCta />
      <CourierMount />
    </>
  );
}
