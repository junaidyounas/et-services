import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { AboutPreview } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ReviewsHighlight } from "@/components/sections/ReviewsHighlight";
import { FAQ } from "@/components/sections/FAQ";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services limit={6} />
      <FeaturedServices limit={4} showViewAll />
      <AboutPreview />
      <WhyChooseUs />
      <ReviewsHighlight />
      <FAQ />
      <ContactCTA />
    </>
  );
}
