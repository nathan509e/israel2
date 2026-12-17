import Nav from './components/Nav';
import Hero from './components/Hero';
import Band from './components/Band';
import PainPoints from './components/PainPoints';
import ClientsStrip from './components/ClientsStrip';
import Work from './components/Work';
import Gallery from './components/Gallery';
import Services from './components/Services';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Nav />

      <main>
        <Hero />
        <ClientsStrip />
        <Band />
        <PainPoints />
        <Work />
        <Gallery />
        <Services />
        <About />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
