import React from "react";

type Listing = {
  id: number;
  mode: "ventas" | "alquileres" | "emprendimientos" | "construccion";
  title: string;
  address: string;
  location: string;
  priceUsd: number;
  priceArs?: number;
  expenses?: number;
  m2tot: number;
  amb: number;
  dorm: number;
  bath: number;
  garage?: number;
  tags?: string[];
  img: string;
  tipo: "local" | "departamento" | "casa" | "ph" | "emprendimiento";
};

export const ListingCard: React.FC<{ item: Listing }> = ({ item }) => {
  const price =
    item.mode === "ventas"
      ? `USD ${item.priceUsd?.toLocaleString()}`
      : `ARS ${item.priceArs?.toLocaleString()}`;

  return (
    <div className="rounded-md border border-gray-200 overflow-hidden bg-white">
      <div className="grid md:grid-cols-[360px_1fr]">
        <div className="relative h-56 md:h-[210px]">
          <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute left-2 top-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded">{item.tags?.[0] ?? item.tipo}</div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-lg font-bold text-gray-900">{price}</div>
              {item.expenses != null && (
                <div className="text-xs text-gray-500">
                  {item.mode === "alquileres" ? `+ ${item.expenses} Expensas` : `${item.expenses} Expensas`}
                </div>
              )}
              <div className="mt-2 font-medium text-gray-800">{item.title}</div>
              <div className="text-sm text-gray-500">{item.address}</div>
              <div className="text-sm text-gray-500">{item.location}</div>
              <div className="mt-2 text-sm text-gray-600 flex flex-wrap gap-4">
                <span>{item.m2tot} m² tot.</span>
                <span>{item.amb} amb.</span>
                <span>{item.dorm} dorm.</span>
                <span>{item.bath} baños</span>
                {item.garage ? <span>{item.garage} coch.</span> : null}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button className="rounded-md border px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">📞</button>
              <button className="rounded-md bg-green-500 text-white px-3 py-2 text-sm hover:bg-green-600">WhatsApp</button>
              <button className="rounded-md bg-blue-500 text-white px-3 py-2 text-sm hover:bg-blue-600">Contactar</button>
            </div>
          </div>

          <p className="mt-2 text-sm text-gray-500 line-clamp-2">
            Impecable propiedad. ¡Lista para visitar!
          </p>
        </div>
      </div>
    </div>
  );
};

export type { Listing };
