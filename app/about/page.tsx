import About from '../../components/About';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';

export const metadata = {
  title: 'About | Sky Satellite Upgrade LLC',
  description: 'Learn about Sky Satellite Upgrade LLC and our mission to modernize satellite and technology systems.',
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <About />
      <Footer />
    </main>
  );
}
