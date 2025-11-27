// src/components/Navbar.js
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            {/* Aquí iría tu Logo */}
            <span className="font-bold text-2xl text-green-700">EcoRío 🌿</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="#inicio" className="hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Inicio</Link>
              <Link href="#actividades" className="hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Actividades</Link>
              <Link href="#ubicacion" className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-700 transition">Cómo llegar</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}