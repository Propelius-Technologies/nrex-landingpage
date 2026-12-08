import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Sections } from "@/components/Sections";
import { RouteStrip } from "@/components/sections/RouteStrip";
import { Stats } from "@/components/sections/Stats";
import { Prices } from "@/components/sections/Prices";
import { WaysToSend } from "@/components/sections/WaysToSend";
import { Tracking } from "@/components/sections/Tracking";
import { Included } from "@/components/sections/Included";
import { Business } from "@/components/sections/Business";
import { CanISend } from "@/components/sections/CanISend";
import { Coverage } from "@/components/sections/Coverage";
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
        <RouteStrip />
        <Stats />
        <Sections
          blocks={{
            prices: <Prices />,
            ways: <WaysToSend />,
            track: <Tracking />,
            included: <Included />,
            business: <Business />,
            canISend: <CanISend />,
            coverage: <Coverage />,
          }}
        />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
