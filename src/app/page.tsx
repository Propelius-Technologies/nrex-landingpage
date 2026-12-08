import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Facts } from "@/components/sections/Facts";
import { Prices } from "@/components/sections/Prices";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Included } from "@/components/sections/Included";
import { Business } from "@/components/sections/Business";
import { Faq } from "@/components/sections/Faq";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Facts />
        <Prices />
        <HowItWorks />
        <Included />
        <Business />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
