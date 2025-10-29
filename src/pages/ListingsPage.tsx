import React, { useMemo, useState } from "react";
import FiltersBar from "../components/FiltersBar";
import { ListingCard } from "../components/ListingCard";
import type { Listing } from "../components/ListingCard";

const MOCK: Listing[] = [
  {
    id: 1,
    mode: "ventas",
    title: "Casa moderna en Nordelta",
    address: "Los Castores, Nordelta",
    location: "Tigre, Buenos Aires",
    priceUsd: 520000,
    expenses: 0,
    m2tot: 420,
    
    amb: 5,
    dorm: 4,
    bath: 3,
    garage: 2,
    tags: ["Pileta", "Jardín"],
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    tipo: "casa",
  },
  {
    id: 2,
    mode: "ventas",
    title: "Departamento en Recoleta",
    address: "Av. Callao 1800",
    location: "Recoleta, CABA",
    priceUsd: 320000,
    expenses: 50000,
    m2tot: 120,
    amb: 4,
    dorm: 3,
    bath: 2,
    garage: 1,
    tags: ["Balcón", "Vista abierta"],
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop",
    tipo: "departamento",
  },
  {
    id: 3,
    mode: "alquileres",
    title: "Departamento con vista al río",
    address: "Juana Manso 1500",
    location: "Puerto Madero, CABA",
    priceUsd: 2500,
    priceArs: 2500000,
    expenses: 0,
    m2tot: 110,
    amb: 3,
    dorm: 2,
    bath: 2,
    garage: 1,
    tags: ["Vista al río", "Amoblado"],
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
    tipo: "departamento",
  },
  {
    id: 4,
    mode: "alquileres",
    title: "Casa familiar con jardín",
    address: "Martínez",
    location: "San Isidro, Buenos Aires",
    priceUsd: 1800,
    priceArs: 2500000,
    expenses: 0,
    m2tot: 300,
    amb: 5,
    dorm: 3,
    bath: 2,
    garage: 2,
    tags: ["Mascotas", "Patio amplio"],
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    tipo: "casa",
  },
  {
    id: 5,
    mode: "emprendimientos",
    title: "Solar Access - Preventa exclusiva",
    address: "Echeverría 2400",
    location: "Belgrano, CABA",
    priceUsd: 145000,
    priceArs: 2500000,
    expenses: 0,
    m2tot: 60,
    amb: 2,
    dorm: 1,
    bath: 1,
    garage: 0,
    tags: ["Preventa", "Amenities"],
    img: "https://imgar.zonapropcdn.com/avisos/1/00/54/11/21/97/720x532/1922546653.jpg?isFirstImage=true",
    tipo: "emprendimiento",
  },
  {
    id: 6,
    mode: "ventas",
    title: "PH reciclado con patio",
    address: "Av. San Juan 3200",
    location: "Boedo, CABA",
    priceUsd: 190000,
    expenses: 15000,
    m2tot: 95,
    amb: 3,
    dorm: 2,
    bath: 1,
    garage: 0,
    tags: ["Patio interno", "Reciclado"],
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop",
    tipo: "ph",
  },
  {
    id: 7,
    mode: "alquileres",
    title: "Departamento amoblado en Palermo",
    address: "Guatemala 5200",
    location: "Palermo, CABA",
    priceUsd: 1500,
    priceArs: 1500000,
    expenses: 0,
    m2tot: 85,
    amb: 3,
    dorm: 2,
    bath: 2,
    garage: 1,
    tags: ["Amoblado", "Balcón"],
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
    tipo: "departamento",
  },
  {
    id: 8,
    mode: "emprendimientos",
    title: "Vía Cramer - Departamentos Premium",
    address: "Cramer 1900",
    location: "Colegiales, CABA",
    priceUsd: 175000,
    priceArs: 2500000,
    expenses: 0,
    m2tot: 70,
    amb: 3,
    dorm: 2,
    bath: 2,
    garage: 1,
    tags: ["Entrega 2026", "Gym & Pool"],
    img: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1600&auto=format&fit=crop",
    tipo: "emprendimiento",
  },
  {
    id: 9,
    mode: "ventas",
    title: "Dúplex con terraza propia",
    address: "Cerviño 4500",
    location: "Palermo Chico, CABA",
    priceUsd: 410000,
    expenses: 70000,
    m2tot: 160,
    amb: 4,
    dorm: 3,
    bath: 2,
    garage: 1,
    tags: ["Terraza", "Vista abierta"],
    img: "https://images.adsttc.com/media/images/62da/fb82/a3cd/1501/67a7/b7ff/large_jpg/apartamentos-en-duplex-en-buenos-aires-15-ejemplos-en-planta_16.jpg?1658518409",
    tipo: "departamento",
  },
  {
    id: 10,
    mode: "emprendimientos",
    title: "Con gimnasio - En construcción",
    address: "Mariano Acha 2002",
    location: "Villa Urquiza, CABA",
    priceUsd: 160000,
    priceArs: 2500000,
    expenses: 0,
    m2tot: 65,
    amb: 2,
    dorm: 1,
    bath: 1,
    garage: 0,
    tags: ["Preventa", "Amenities"],
    img: "https://imgar.zonapropcdn.com/avisos/1/00/54/09/87/74/720x532/1922196680.jpg?isFirstImage=true",
    tipo: "emprendimiento",
  },
];

const ListingsPage: React.FC<{ mode: "ventas" | "alquileres" | "emprendimientos" | "construccion" }> = ({ mode }) => {
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState("");
  const [ambientes, setAmbientes] = useState("");
  const [precio, setPrecio] = useState("");

  const data = useMemo(() => {
    let arr = MOCK.filter((x) => x.mode === mode);

    if (q.trim()) {
      const k = q.toLowerCase();
      arr = arr.filter(
        (x) =>
          x.title.toLowerCase().includes(k) ||
          x.address.toLowerCase().includes(k) ||
          x.location.toLowerCase().includes(k)
      );
    }
    if (tipo) arr = arr.filter((x) => x.tipo === (tipo as any));
    if (ambientes) {
      const n = parseInt(ambientes, 10);
      if (!isNaN(n)) {
        arr = arr.filter((x) => (n === 4 ? x.amb >= 4 : x.amb === n));
      }
    }
    if (precio) {
      const [minS, maxS] = precio.split("-");
      const min = minS ? parseInt(minS, 10) : 0;
      const max = maxS ? parseInt(maxS, 10) : Infinity;
      arr = arr.filter((x) => {
        const p = mode === "ventas" ? x.priceUsd ?? 0 : x.priceArs ?? 0;
        return p >= min && p <= max;
      });
    }
    return arr;
  }, [mode, q, tipo, ambientes, precio]);

  return (
    <div className="bg-[#f8fafc] ">
      <div className="sticky top-20 z-40"><FiltersBar
        mode={mode}
        q={q} setQ={setQ}
        tipo={tipo} setTipo={setTipo}
        ambientes={ambientes} setAmbientes={setAmbientes}
        precio={precio} setPrecio={setPrecio}
      />
      </div>
      

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-sm text-gray-600 mb-4">
          {data.length} propiedades en {mode === "ventas" ? "venta" : "alquiler"}
        </div>

        <div className="space-y-4">
          {data.map((item) => (
            <ListingCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default ListingsPage;
