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
const inicial_2 = () => {
    try {
        let data = localStorage.getItem("ventas")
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
            case "cantidad":{
                return state.map(item => item.pieza === action.producto  ? {...item, cantidad: item.cantidad - Number(action.cantidad)} : item)
            }
            default:{
                return state
            }
        }
    },[], inicial)

    // usefetc para guardar nueva data del usereducer

  useEffect(() => {
    try {
        localStorage.setItem("productos", JSON.stringify(producto));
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

    const restar = (pro) => {
        if(pro.cantidad <= 0){
            return
        }
        
        dispatch({
            type: "restar",
            id:pro.id,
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
        settotal(total - Number(pro.cantidad))
    }

    // pagina numero 1 ----------------------------------------------------------


    // pagina numero 2 ----------------------------------------------------------


    // usereducer de la segunda pagina

    const [ventas, dispatch_2] = useReducer((state = [], action) => {
        switch(action.type){
            case "add_venta":{
                return [...state,{
                    id: `VT:${crypto.randomUUID().slice(0,6)}`,
                    producto: action.producto,
                    fecha: action.fecha,
                    unitario: action.unitario,
                    cantidad: action.cantidad,
                    total: action.unitario * action.cantidad

                }]
            }
            case "borrar":{
                return state.filter(ven => ven.id !== action.id)
            }
            default:{
                return state
            }
        }
    },[], inicial_2)


  useEffect(() => {
    try {
        localStorage.setItem("ventas", JSON.stringify(ventas));
    } catch (error) {
        console.log(error);
    }
}, [ventas]);

    //estados de los inputs

    const [producto_venta, setproducto_venta] = useState("")
    const [cantidad_venta, setcantidad_venta] = useState(0)
    const [unitario, setunitario] = useState(0)

    //funcion para agregar los inputs

    const pro_venta = ({target}) => {
        setproducto_venta(target.value)
    }
    const cant_venta = ({target}) => {
        setcantidad_venta(target.value)
    }
    const unit_venta = ({target}) => {
        setunitario(target.value)
    }

    //estados del ventas totales, ingresos totatel y total de unidades vendidas

    const [venta_total, setventa_total] = useState(() => {
        try {
            let data = localStorage.getItem("venta_total")
            if(!data) return 0
            const parsed = JSON.parse(data)
            return parsed
        } catch (error) {
            console.log(error)
            return 0
        }
    })
    const [ingresos, setingresos] = useState(() => {
        try {
            let data = localStorage.getItem("ingreso_total")
            if(!data) return 0
            const parsed = JSON.parse(data)
            return parsed
        } catch (error) {
            console.log(error)
            return 0
        }
    })
    const [unidad_total, setunidad_total] = useState(() => {
        try {
            let data = localStorage.getItem("unidad_total")
            if(!data) return 0
            const parsed = JSON.parse(data)
            return parsed
        } catch (error) {
            console.log(error)
            return 0
        }
    })

    // effect de los estados

    useEffect(() => {
      try {
        return localStorage.setItem("venta_total", JSON.stringify(venta_total))
      } catch (error) {
        console.log(error)
      }
    }, [venta_total])

    useEffect(() => {
      try {
        return localStorage.setItem("unidad_total", JSON.stringify(unidad_total))
      } catch (error) {
        console.log(error)
      }
    }, [unidad_total])

    useEffect(() => {
      try {
        return localStorage.setItem("ingreso_total", JSON.stringify(ingresos))
      } catch (error) {
        console.log(error)
      }
    }, [ingresos])
    

    //funciones de los estados 
    
    const vnt_total = () => {
        setventa_total(venta_total + 1)
    }

    const ing_total = (a,b) => {
        setingresos(ingresos + Number(a) * Number(b))
    }

    const uni_total = (cant) => {
        setunidad_total(unidad_total + cant)
    }
 
    //funcion para agregar objetos al reducer

    const add_vent = () => {

        if(!validacion_2()) return

        if(producto.length === 0){
            resetear_2()
            return alert("no hay productos registrados")
        } 

        let fecha = new Date()

        const producto_encontrado = producto.find(pro => pro.pieza.trim() === producto_venta.trim())

        if(!producto_encontrado) return alert("producto no encontrado")

        if(producto_encontrado.cantidad >= Number(cantidad_venta)){
            dispatch_2({
            type:"add_venta",
            producto: producto_venta.trim(),
            cantidad: Number(cantidad_venta),
            unitario: Number(unitario),
            fecha: `${fecha.getDate()}/${fecha.getMonth()}/${fecha.getFullYear()}, ${fecha.getHours()}:${fecha.getMinutes().toString().padStart(2,"0")}`
            })
            dispatch({
                type:"cantidad",
                producto: producto_venta.trim(),
                cantidad: Number(cantidad_venta)
            })
            resetear_2()
            settotal(total - Number(cantidad_venta))
            vnt_total()
            ing_total(unitario, cantidad_venta)
            uni_total(Number(cantidad_venta))
        }else{
            alert("no hay suficientes productos")
        }

       

        //descontar la cantidad del producto cuando se agrega una nueva venta 
    }

    //hacer validacion de datos para saber si hay productos para vender

    // estados de los mensajes de error

    const [pro_venta_error, setpro_venta_error] = useState("")
    const [cant_venta_error, setcant_venta_error] = useState("")
    const [unit_error, setunit_error] = useState("")



    const validacion_2 = () => {
        let estado = true

        if(!producto_venta.trim()){
            setpro_venta_error("ingrese el producto a vender")
            estado = false
        }else{
            setpro_venta_error("")
        }

        if(!Number(cantidad_venta)){
            setcant_venta_error("ingrese la cantidad a vender")
            estado = false
        }else{
            setcant_venta_error("")
        }

        if(!Number(unitario)){
            setunit_error("ingrese el precio unitario")
            estado = false
        }else{
            setunit_error("")
        }

        return estado

    }

    // funcion eliminar stock

    const eliminar_2 = (ven) => {
        dispatch_2({
            type: "borrar",
            id : ven.id
        })
       
       
    }




    //funcion para resetear los inputs

    const resetear_2 = () => {
        setcantidad_venta(0)
        setproducto_venta("")
        setunitario(0)
    }


  return (
    <Provider.Provider value={{pieza, pieza_info, cantidad, cantidad_info, producto, add, piezaerror, cantidaderror, sumar, restar, eliminar, total, producto_venta, cantidad_venta, unitario, unit_venta, cant_venta, pro_venta, ventas, add_vent, pro_venta_error, cant_venta_error, unit_error, eliminar_2, venta_total, unidad_total, ingresos}}>
        {children}
    </Provider.Provider>
  )
}
