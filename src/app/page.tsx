import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TapeMarquee } from "@/components/TapeMarquee";
import { Stats } from "@/components/Stats";
import { Sections } from "@/components/Sections";
import { WaysToSend } from "@/components/WaysToSend";
import { PriceExplorer } from "@/components/PriceExplorer";
import { TrackDemo } from "@/components/TrackDemo";
import { Included } from "@/components/Included";
import { CanISend } from "@/components/CanISend";
import { Business } from "@/components/Business";
import { Coverage } from "@/components/Coverage";
import { Faq } from "@/components/Faq";
import { ClosingCta } from "@/components/ClosingCta";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TapeMarquee />
        <Stats />
        <Sections
          blocks={{
            ways: <WaysToSend />,
            prices: <PriceExplorer />,
            track: <TrackDemo />,
            included: <Included />,
            canISend: <CanISend />,
            business: <Business />,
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
