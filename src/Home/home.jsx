import './home.css'
import { useContext } from 'react'
import { Provider } from '../context/contextProvider'

export const Home = () => {

    const {pieza, pieza_info, cantidad, cantidad_info, producto, add, piezaerror, cantidaderror, sumar , restar, eliminar, total} = useContext(Provider)

  return (
    <div className="padre">
        <div className="hijo_menu">
            <h1>control de inventario</h1>
            <p>desarrollado por @jhona</p>
            <h1>{`cantidad de piezas total: ${total}`}</h1>
        </div>
        <div className="hijo_entrada">
            <h1>registrar nueva pieza o producto</h1>
            <div className="container">
                <div className="entrada">
                    <input type="text" placeholder="nombre de la pieza" value={pieza} onChange={pieza_info}/>
                    <p className="nombre_error">{piezaerror}</p>
                </div>
                <div className="entrada">
                    <input type="number" id="cantidad" placeholder="" value={cantidad} onChange={cantidad_info}/>
                    <label htmlFor="cantidad">cantidad inicial</label>
                    <p className="cantidad_error">{cantidaderror}</p>
                </div>
                <button type='button' onClick={() => add()}>registrar</button>
            </div>
        </div>
        <div className="hijo_table">
            <table>
                <thead>
                    <tr>
                        <th>nombre de la pieza</th>
                        <th>cantidad</th>
                        <th>ajustar stock</th>
                        <th>eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {producto?.map(pro => {
                        return(
                            <tr key={pro.id}>
                                <td>{pro.pieza}</td>
                                <td>{`${pro.cantidad} unidades`}</td>
                                <td><button className="botom_menos" onClick={() => restar(pro.id)}>-</button> <p className="cantidad_stock">{pro.cantidad}</p> <button className="botom_mas" onClick={() => sumar(pro.id)}>+</button></td>
                                <td><button onClick={() => eliminar(pro)}>x</button></td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    </div>
  )
}


