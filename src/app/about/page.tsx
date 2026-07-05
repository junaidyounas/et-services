import { PageHeader } from "@/components/sections/Contact";
import { AboutContent } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About E&T Services"
        subtitle="Honest car repairs from Edgar and the team in Kilkenny"
      />
      <AboutContent />
      <WhyChooseUs />
      <ContactCTA />
    </>
  );
}
