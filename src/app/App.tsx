import { Hero } from './components/Hero';
import { FeaturedProperties } from './components/FeaturedProperties';
import { ProcessSection } from './components/ProcessSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <FeaturedProperties />
      <ProcessSection />
      <Testimonials />
      <Footer />
    </div>
  );
}
