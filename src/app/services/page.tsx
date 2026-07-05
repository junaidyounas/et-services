import { PageHeader } from "@/components/sections/Contact";
import { Services } from "@/components/sections/Services";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Professional car repairs for all makes and models in Kilkenny"
      />
      <Services showHeading={false} />
      <FeaturedServices />
      <ContactCTA />
    </>
  );
}
