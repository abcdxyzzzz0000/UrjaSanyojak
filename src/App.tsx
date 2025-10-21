import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HighlightStrip } from './components/HighlightStrip';
import { HowItWorks } from './components/HowItWorks';
import { WhyJoin } from './components/WhyJoin';
import { TakeAction } from './components/TakeAction';
import { FeasibilityCheck } from './components/FeasibilityCheck';
import { Testimonials } from './components/Testimonials';
import { useScrollAnimation } from './hooks/useScrollAnimation';

function App() {
  useScrollAnimation();

  return (
    <div className="min-h-screen relative">
      {/* Static Background Image */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/nature.jpeg')",
          backgroundAttachment: 'fixed',
          filter: 'brightness(0.8)' // Decrease brightness by 20%
        }}
      >
        {/* Enhanced overlay for better text readability */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>
      </div>
      
      {/* Content with transparent backgrounds */}
      <div className="relative z-10">
        <Header />
        <Hero />
        <HighlightStrip />
        <HowItWorks />
        <WhyJoin />
        <TakeAction />
        <FeasibilityCheck />
        <Testimonials />
      </div>
    </div>
  );
}

export default App;
