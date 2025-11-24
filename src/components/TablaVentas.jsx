import React from 'react'

const TablaVentas = () => {
  return (

        <section className="lg:col-span-2 bg-white p-4 rounded-2xl shadow">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Últimas ventas</h2>
                <button className="text-sm px-3 py-1 border rounded hover:bg-gray-50">Ver todas</button>
              </div>

              {/* Tabla simple de ejemplo */}
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="text-left text-gray-500">
                    <tr>
                      <th className="py-2">ID</th>
                      <th className="py-2">Cliente</th>
                      <th className="py-2">Total</th>
                      <th className="py-2">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    <tr className="border-t">
                      <td className="py-2">#124</td>
                      <td className="py-2">María</td>
                      <td className="py-2">$1.250</td>
                      <td className="py-2">Completada</td>
                    </tr>
                    <tr className="border-t">
                      <td className="py-2">#123</td>
                      <td className="py-2">Juan</td>
                      <td className="py-2">$890</td>
                      <td className="py-2">Pendiente</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
      
    
  )
}

export default TablaVentas
