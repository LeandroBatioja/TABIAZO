// src/components/Hero.js
export default function Hero() {
  return (
    <div id="inicio" className="relative h-screen flex items-center justify-center text-center">
      {/* Imagen de Fondo con oscurecimiento para que se lea el texto */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('/hero-rio.jpg')" }} // Asegúrate de poner tu foto en la carpeta public
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 shadow-lg">
          Descubre la Magia del <span className="text-green-400">Río Tabiazo</span>
        </h1>
        <p className="text-xl text-gray-200 mb-8">
          Naturaleza, gastronomía local y descanso en un solo lugar. 
          La escapada perfecta para tu fin de semana.
        </p>
        <a href="#ubicacion" className="bg-white text-green-800 font-bold py-3 px-8 rounded-full shadow-xl hover:scale-105 transition transform duration-200">
          Ver Ubicación Exacta
        </a>
      </div>
    </div>
  );
}
