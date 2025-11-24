import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Ventas from '../pages/Ventas'
import Configuracion from '../pages/Configuracion'
import Clientes from '../pages/Clientes'
import Productos from '../pages/Productos'
import Error404 from '../pages/Error404'
import EditFormProducto from '../components/productos/EditFormProducto'
import AddFormProducto from '../components/productos/AddFormProducto'


const AppRouter = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home />}>
              <Route path='productos' element={<Productos />} />
              <Route path='productos/registrar' element={<AddFormProducto/>} />
              <Route path='productos/editar/:id' element={<EditFormProducto/>} />

              <Route path='clientes' element={ <Clientes /> } />
              <Route path='ventas' element={ <Ventas /> } />
              <Route path='configuracion' element={ <Configuracion /> } />
              <Route path='*' element={ <Error404 /> } />
            </Route>
          </Routes>
    </div>
  )
}

export default AppRouter
