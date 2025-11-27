import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import MapSection from '../components/MapSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <MapSection />
      
      {/* Footer Sencillo */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© 2025 Turismo Río. Te esperamos con los brazos abiertos.</p>
      </footer>
    </main>
  );
}