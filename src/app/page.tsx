import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import { BookingProvider } from "@/lib/booking-context";
import { MuiProvider } from "@/components/mui-provider";
import { WelcomeScreen } from "@/components/welcome-screen";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/about-section";
import { AccommodationSection } from "@/components/accommodation-section";
import { ExperiencesSection } from "@/components/experiences-section";
import { GallerySection } from "@/components/gallery-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { FloatingContact } from "@/components/floating-contact";
import { BookingModal } from "@/components/booking-modal";

export default function Home() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <MuiProvider>
          <BookingProvider>
            <WelcomeScreen />
            <ScrollProgress />
            <SiteHeader />
            <main>
              <Hero />
              <AboutSection />
              <AccommodationSection />
              <ExperiencesSection />
              <GallerySection />
              <TestimonialsSection />
              <ContactSection />
            </main>
            <SiteFooter />
            <FloatingContact />
            <BookingModal />
          </BookingProvider>
        </MuiProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
