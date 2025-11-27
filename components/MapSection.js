// src/components/MapSection.js
export default function MapSection() {
  // REEMPLAZA ESTO con las coordenadas reales de tu atracción
  const lat = "-0.000000"; 
  const lng = "-78.000000"; 
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <section id="ubicacion" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Columna de Texto y Botones de Ruta */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            ¿Cómo llegar al Paraíso?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Estamos ubicados en el km 15 vía a la Costa. El acceso es pavimentado y contamos con parqueadero seguro.
          </p>

          <div className="bg-blue-50 p-6 rounded-xl mb-8 border border-blue-100">
            <h4 className="font-bold text-blue-800 mb-2">🚗 Indicaciones Rápidas:</h4>
            <ul className="list-disc list-inside text-blue-700 space-y-2">
              <li>Toma la carretera principal hacia el sur.</li>
              <li>Gira a la derecha en el letrero "Bienvenidos al Río".</li>
              <li>Avanza 500 metros hasta el puente colgante.</li>
            </ul>
          </div>

          <h3 className="font-bold mb-4">Navegar con un clic:</h3>
          <div className="flex flex-wrap gap-4">
            <a 
              href={googleMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-lg transition"
            >
              📍 Abrir ruta en Google Maps
            </a>
            <a 
              href={`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition"
            >
              🚘 Ir con Waze
            </a>
          </div>
        </div>

        {/* Columna del Mapa Visual (Embed) */}
        <div className="h-96 w-full bg-gray-200 rounded-3xl overflow-hidden shadow-2xl relative">
           {/* Para obtener este link, ve a Google Maps -> Compartir -> Insertar un mapa -> Copiar HTML */}
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!..." 
             width="100%" 
             height="100%" 
             style={{border:0}} 
             allowFullScreen="" 
             loading="lazy"
             referrerPolicy="no-referrer-when-downgrade"
             className="absolute inset-0"
           ></iframe>
        </div>

      </div>
    </section>
  );
}