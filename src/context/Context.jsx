import { useState, useEffect, useReducer, act } from "react"
import { Provider } from "./contextProvider"

const inicial = () => {
    try {
        let data = localStorage.getItem("productos")
        if(!data)return []
        const parsed =  JSON.parse(data)
        return parsed
    } catch (error) {
        console.log(error)
        return []
    }
}

export const Context = ({children}) => {

    // crear usereducer

    const [producto, dispatch] = useReducer((state= [] , action) => {
        switch(action.type){
            case "add_item":{
                return [...state, {
                    id: crypto.randomUUID().slice(0, 6),
                    pieza: action.pieza,
                    cantidad: action.cantidad
                }]
            }
            case "sumar":{
                return state.map(pro => {
                    if(pro.id === action.id){
                        return {...pro, cantidad: pro.cantidad + Number(action.valor)}
                    }else{
                        return pro
                    }
                })
            }
            case "restar":{
                return state.map(pro => {
                    if(pro.id === action.id){
                        return {...pro, cantidad: Math.max(0,pro.cantidad - Number(action.valor))}
                    }else{
                        return pro
                    }
                })
            }
            case "borrar":{
                return state.filter(pro => pro.id !== action.id)
            }
            default:{
                return state
            }
        }
    },[], inicial)

    // usefetc para guardar nueva data del usereducer

  useEffect(() => {
    try {
        const datosAGuardar = Array.isArray(producto) ? producto : [];
        localStorage.setItem("productos", JSON.stringify(datosAGuardar));
    } catch (error) {
        console.log(error);
    }
}, [producto]);
    

    //variables del input

    const [pieza, setpieza] = useState("")
    const [cantidad, setcantidad] = useState("0")

    const [piezaerror, setpiezaerror] = useState("")
    const [cantidaderror, setcantidaderror] = useState("")

    const [total, settotal] = useState(() => {
        try {
            const data = localStorage.getItem("total")
            if(!data) return 0
            let parsed = JSON.parse(data)
            return parsed
        } catch (error) {
            console.log(error)
            return 0
        }
    })


    useEffect(() => {
        try {
            return localStorage.setItem("total", JSON.stringify(total))
        } catch (error) {
            console.log(error)
        }
    }, [total])
    

    //funcion para capturar el valor 

    const pieza_info = ({target}) => {
        setpieza(target.value)
    }
    const cantidad_info = ({target}) => {
        setcantidad(target.value)
    }

    //agregar nuevos objetos al reducer

    const add = () => {
        if (!validar()) return;

        dispatch({
            type: "add_item",
            pieza: pieza.trim(),
            cantidad: Number(cantidad)       
        });

        settotal(total + Number(cantidad))

        resetear();
    };

    //funcion para validar las variables como pieza y cantidad

    const validar = () => {
        let esValido = true;
        const nombreLimpio = pieza.trim();
        const cantidadNum = Number(cantidad);

        if (!nombreLimpio) {
            setpiezaerror("Ingrese un producto");
            esValido = false;
        } else {
            setpiezaerror("");
        }

        if (!cantidad || Number.isNaN(cantidadNum) || cantidadNum <= 0) {
            setcantidaderror("Ingrese una cantidad mayor a 0");
            esValido = false;
        } else {
            setcantidaderror("");
        }

        return esValido;
    };

    //funcion para resetear los usestate

    const resetear = () => {
        setcantidad("");
        setpieza("");
    };


    // funcion para ajustar el stock 

    const sumar = (id) => {
        dispatch({
            type: "sumar",
            id,
            valor : 1
        })
        settotal(total + 1)
    }

    const restar = (id) => {
        if(id.cantidad <= 0){
            return
        }
        
        dispatch({
            type: "restar",
            id:id.id,
            valor : 1
        })
        
        if(total <= 0){
            return
        }
        settotal(total - 1)
    }


    // funcion eliminar

    const eliminar = (pro) => {
        dispatch({
            type: "borrar",
            id : pro.id
        })
        settotal(total - pro.cantidad)
    }

  return (
    <Provider.Provider value={{pieza, pieza_info, cantidad, cantidad_info, producto, add, piezaerror, cantidaderror, sumar, restar, eliminar, total}}>
        {children}
    </Provider.Provider>
  )
}
