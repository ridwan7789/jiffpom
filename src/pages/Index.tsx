import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import WhySection from '@/components/WhySection';
import LaunchSection from '@/components/LaunchSection';
import SocialSection from '@/components/SocialSection';
import Footer from '@/components/Footer';
import Snowfall from '@/components/Snowfall';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Snowfall />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <WhySection />
        <LaunchSection />
        <SocialSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
