import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import UnifiedMessaging from '@/components/home/UnifiedMessaging';
import ServicesPreview from '@/components/home/ServicesPreview';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Cta from '@/components/home/Cta';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <Hero />
      <Stats />
      <UnifiedMessaging />
      <ServicesPreview />
      <WhyChooseUs />
      <Cta />
      <Footer />
    </main>
  );
}
