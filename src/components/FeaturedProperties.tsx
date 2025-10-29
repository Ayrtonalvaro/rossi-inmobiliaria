import React from "react";

const properties = [
  {
    id: 1,
    title: "Casa frente al lago",
    price: "US$ 1.200.000",
    beds: 4,
    baths: 3,
    area: "320 m²",
    location: "Nordelta, Buenos Aires",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Residencia moderna con jardín",
    price: "US$ 850.000",
    beds: 3,
    baths: 2,
    area: "240 m²",
    location: "Pilar, Buenos Aires",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Departamento de lujo con vista al río",
    price: "US$ 650.000",
    beds: 2,
    baths: 2,
    area: "150 m²",
    location: "Puerto Madero, CABA",
    img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
  },
];

const FeaturedProperties: React.FC = () => {
  return (
    <section id="propiedades" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
 
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Nuestras Propiedades
          </h2>
        </div>

   
        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((p) => (
            <div
              key={p.id}
              className="group rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 text-left">
                <h3 className="text-gray-900 font-semibold text-lg mb-1">{p.title}</h3>
                <p className="text-gray-500 text-sm mb-2">{p.location}</p>
                <p className="text-gray-700 text-sm mb-4">
                  {p.beds} Camas • {p.baths} Baños • {p.area}
                </p>
                <p className="text-blue-700 font-bold text-lg mb-4">{p.price}</p>
                <button className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 transition">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <button className="bg-black text-white font-semibold px-6 py-3 rounded-md hover:bg-gray-900 transition">
            Ver más propiedades
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
