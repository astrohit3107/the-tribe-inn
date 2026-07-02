import { hero } from "@/lib/content/home";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/home/About";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { ExpeditionsPreview } from "@/components/sections/home/ExpeditionsPreview";
import { Gallery } from "@/components/sections/home/Gallery";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { Location } from "@/components/sections/Location";
import { BookingCTA } from "@/components/sections/BookingCTA";

export default function HomePage() {
  return (
    <>
      {/* Hero — [Hero Image] placeholder inside <Media> */}
      <Hero
        media={hero.media}
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        size="full"
        scrollIndicator
      />
      <About />
      <WhyChooseUs />
      <ExpeditionsPreview />
      <Gallery />
      <Testimonials />
      <Location />
      <BookingCTA />
    </>
  );
}
