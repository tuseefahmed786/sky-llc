import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import Services from '../../components/Services';

export const metadata = {
  title: 'Services | Sky Satellite Upgrade LLC',
  description: 'Explore the services offered by Sky Satellite Upgrade LLC, from development to cybersecurity.',
};

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <Services />
      <Footer />
    </main>
  );
}
