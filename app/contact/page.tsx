import Contact from '../../components/Contact';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';

export const metadata = {
  title: 'Contact | Sky Satellite Upgrade LLC',
  description: 'Get in touch with Sky Satellite Upgrade LLC for satellite and business technology support.',
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}
