import { Children, createContext, useContext, useEffect, useState } from "react";


const url_api = 'http://localhost:3000/api/productos/'


const ProductosContext = createContext();


export const ProductosProvider =({children}) => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState();
    const recargarProductos = () => getProductos();

    
    useEffect(()=>{
        getProductos();
    }, []);

    const getProductos = async() => {
            try{
            
                setLoading(true);
                const resProductos = await fetch(url_api);
                const dataProductos = await resProductos.json();
                setProductos(dataProductos);
                
            }catch(err){
                console.error(err.message);
            
            }finally{
                setLoading(false);
            }
        }

    const createProducto = async (producto)=>{
        try{
            const response = await fetch(url_api,{
                method:'POST',
                headers:{
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(producto)
            });

            if(!response.ok){
                    console.log('error al almacenar producto')
            }
            const data = await response.json();

            setProductos(prevProductos=>[...prevProductos, data])


        }catch(err){
            console.log(err.message)
        }    
    }
        
    const updateProducto = async (id, producto) => {
        try{
            const response = await fetch(`${url_api}${id}`,{
                method:'PUT',
                headers:{
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(producto)
            });

            if(!response.ok){
                console.log('Error al actualizar producto.')
            }

            const data = await response.json();
            setProductos(productos.map( (p)=> p._id === id ? data : p ))

        }catch(error){
                console.log(error.message)
        }
    }

    const deleteProducto = async (id) => {
        try{
            const response = await fetch(`${url_api}${id}`,{
                method:'DELETE',
            })

            if(!response.ok){
                console.log('Error al eliminar producto.')
            }

            setProductos( productos.filter((p)=>p._id !== id ) )

        }catch(error){
            console.log(error.message)
        }
    }
       

        return (
            <ProductosContext.Provider value={{productos, loading, recargarProductos, createProducto, updateProducto, deleteProducto}} >
                {children}
            </ProductosContext.Provider>
        );

};

export const useProductos = ()=> useContext(ProductosContext)