import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { FaqSection } from './sections/FaqSection';
import { HeroSection } from './sections/HeroSection';
import { MembershipSection } from './sections/MembershipSection';
import { ObjectivesSection } from './sections/ObjectivesSection';
import { UpcomingBookSection } from './sections/UpcomingBookSection';
import { YoutubeSection } from './sections/YoutubeSection';

export function HomePage({ onOpenMembership, onOpenDonation }) {
  return (
    <>
      <HeroSection
        onOpenMembership={onOpenMembership}
        onOpenDonation={onOpenDonation}
      />
      <AboutSection />
      <ObjectivesSection />
      <YoutubeSection />
      <UpcomingBookSection />
      <MembershipSection
        onOpenMembership={onOpenMembership}
        onOpenDonation={onOpenDonation}
      />
      <FaqSection />
      <ContactSection />
    </>
  );
}
