import { Navbar } from './components/Navbar';
import { GrainOverlay } from './components/GrainOverlay';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { TrustStrip } from './sections/TrustStrip';
import { Services } from './sections/Services';
import { FeaturedWork } from './sections/FeaturedWork';
import { WhyZylino } from './sections/WhyZylino';
import { Process } from './sections/Process';
import { Technology } from './sections/Technology';
import { About } from './sections/About';
import { FinalCTA } from './sections/FinalCTA';
import { Contact } from './sections/Contact';

export default function App() {
  return (
    <>
      <GrainOverlay />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <FeaturedWork />
        <WhyZylino />
        <Process />
        <Technology />
        <About />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
