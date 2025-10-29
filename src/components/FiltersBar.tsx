import React from "react";
import { useNavigate } from "react-router-dom";

type Mode = "ventas" | "alquileres" | "emprendimientos" ;

type Props = {
  mode: Mode;
  q: string; setQ: (v: string) => void;
  tipo: string; setTipo: (v: string) => void;
  ambientes: string; setAmbientes: (v: string) => void;
  precio: string; setPrecio: (v: string) => void;
};

const FiltersBar: React.FC<Props> = ({
  mode, q, setQ, tipo, setTipo, ambientes, setAmbientes, precio, setPrecio,
}) => {
  const navigate = useNavigate();

  const modeToPath: Record<Mode, string> = {
    ventas: "/ventas",
    alquileres: "/alquileres",
    emprendimientos: "/emprendimientos",
  };

  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-3 items-center">

    
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ingresá ciudades o barrios"
          className="h-10 w-full sm:w-80 rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

 
        <select
          aria-label="Tipo de operación"
          value={mode}
          onChange={(e) => navigate(modeToPath[e.target.value as Mode])}
          className="h-10 rounded-md border border-gray-300 px-3 text-sm bg-white"
        >
          <option value="ventas">Comprar</option>
          <option value="alquileres">Alquilar</option>
          <option value="emprendimientos">Emprendimientos</option>
        </select>

   
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className="h-10 rounded-md border border-gray-300 px-3 text-sm bg-white"
        >
          <option value="">Propiedad</option>
          <option value="departamento">Departamento</option>
          <option value="casa">Casa</option>
          <option value="ph">PH</option>
          <option value="local">Local</option>
        </select>

      
        <select
          value={ambientes}
          onChange={(e) => setAmbientes(e.target.value)}
          className="h-10 rounded-md border border-gray-300 px-3 text-sm bg-white"
        >
          <option value="">Amb | Dorm</option>
          <option value="1">1 amb</option>
          <option value="2">2 amb</option>
          <option value="3">3 amb</option>
          <option value="4">4+ amb</option>
        </select>


        <select
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          className="h-10 rounded-md border border-gray-300 px-3 text-sm bg-white"
        >
          <option value="">Precio</option>
          <option value="0-100000">Hasta USD 100.000</option>
          <option value="100000-200000">USD 100k – 200k</option>
          <option value="200000-500000">USD 200k – 500k</option>
          <option value="500000-">USD 500k+</option>
        </select>

        <button className="h-10 rounded-md border border-gray-300 px-3 text-sm hover:bg-gray-50">
          Más filtros
        </button>

        <div className="ml-auto hidden md:flex items-center gap-4 text-sm text-gray-600">
          <button className="hover:text-blue-700">Ver mapa</button>
          <button className="hover:text-blue-700">Ordenar</button>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
