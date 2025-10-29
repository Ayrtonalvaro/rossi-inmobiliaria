import React from "react";
import { useNavigate } from "react-router-dom";

type Tile = {
  key: "ventas" | "alquileres" | "emprendimientos" | "construccion";
  label: string;
  sub: string;
  route: string;
  img: string;
  span?: { cols?: 1 | 2; rows?: 1 | 2 };
};

const tiles: Tile[] = [
  {
    key: "ventas",
    label: "Ventas",
    sub: "Oportunidades únicas",
    route: "/ventas",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
    span: { cols: 1, rows: 1 },
  },
  {
    key: "emprendimientos",
    label: "Proyectos",
    sub: "Desarrollos y obras",
    route: "/emprendimientos",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
    span: { cols: 1, rows: 1 },
  },
  {
    key: "alquileres",
    label: "Alquileres",
    sub: "Casas y departamentos",
    route: "/alquileres",
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop",
    span: { cols: 1, rows: 2 },
  },
  {
    key: "construccion",
    label: "En construcción",
    sub: "Edificios en obra",
    route: "/construccion",
    img: "https://images.unsplash.com/photo-1591955506264-3f5a6834570a?q=80&w=1600&auto=format&fit=crop",
    span: { cols: 2, rows: 1 },
  },
];

const CategoryMosaic: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Encontremos tu hogar
          </h2>
        </div>

        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[220px]">
          {tiles.map((t) => (
            <button
              key={t.key}
              onClick={() => navigate(t.route)}
              className={[
                "relative overflow-hidden rounded-xl group border border-gray-200 cursor-pointer",
                t.span?.cols === 2 ? "lg:col-span-2" : "",
                t.span?.rows === 2 ? "lg:row-span-2" : "",
              ].join(" ")}
            >
              <img
                src={t.img}
                alt={t.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="block text-white/80 text-[11px] tracking-wide uppercase">
                  {t.sub}
                </span>
                <span className="mt-1 block text-white font-extrabold text-2xl drop-shadow">
                  {t.label}
                </span>
              </div>
              <div className="absolute inset-0 ring-0 ring-blue-600/0 group-hover:ring-4 group-hover:ring-blue-600/30 transition" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryMosaic;
