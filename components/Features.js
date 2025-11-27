// src/components/Features.js
const actividades = [
  {
    titulo: "Gastronomía Local",
    desc: "Disfruta de los mejores comedores al pie del río. Tilapia asada y platos típicos.",
    icon: "🍲", 
    ubicacion: "Zona Norte del Río"
  },
  {
    titulo: "Hoteles y Cabañas",
    desc: "Hospedaje cómodo con vista a la naturaleza. Desde camping hasta cabañas de lujo.",
    icon: "🏡",
    ubicacion: "Sector El Mirador"
  },
  {
    titulo: "Deportes Acuáticos",
    desc: "Tubing, canotaje y zonas seguras para nadar con toda la familia.",
    icon: "🚣",
    ubicacion: "Puerto Principal"
  }
];

export default function Features() {
  return (
    <section id="actividades" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            ¿Qué puedes hacer aquí?
          </h2>
          <p className="mt-4 text-lg text-gray-500">Todo lo que necesitas para un día inolvidable.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {actividades.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 p-8 border-t-4 border-green-500">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.titulo}</h3>
              <p className="text-gray-600 mb-4">{item.desc}</p>
              <div className="text-sm text-green-700 font-semibold flex items-center">
                📍 {item.ubicacion}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}