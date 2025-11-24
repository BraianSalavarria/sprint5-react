import { useState, useEffect } from "react";
import ActividadReciente from "../ActividadReciente";
import TablaVentas from "../TablaVentas";
import Header from "./Header";
import EstadisticaGral from "../EstadisticaGral";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

export default function Dashboard() {
  const [stats, setStats] = useState({ ventas: 0, productos: 0, clientes: 0 });
  const [recent, setRecent] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // datos de ejemplo – reemplazalos por llamadas a tu API cuando estés listo
    setStats({ ventas: 128, productos: 42, clientes: 76 });
    setRecent([
      "Venta #124 generada",
      "Producto 'Pan Francés' actualizado",
      "Cliente 'María' registrado",
    ]);
  }, []);


  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <Header setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />

      <div className=" w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 ">
        <div className="flex gap-6">
        
        
          <Sidebar sidebarOpen={sidebarOpen} />

          
          <main className="flex-1 min-w-0 ">
           
            <EstadisticaGral />
            
           
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6"> 
              <ActividadReciente />
              <TablaVentas />
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}