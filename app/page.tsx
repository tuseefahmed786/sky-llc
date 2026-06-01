import About from '../components/About';
import Blog from '../components/Blog';
import Contact from '../components/Contact';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Industries from '../components/Industries';
import Navbar from '../components/Navbar';
import Process from '../components/Process';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Process />
      <Industries />
      <WhyChooseUs />
      <Blog />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  );
}
