import { useContext } from "react"
import { Provider } from "../context/contextProvider"
import { Menu } from "../menu/menu"
import './ventas.css'

export const Ventas = () => {

  const {producto_venta, cantidad_venta, unitario, unit_venta, cant_venta, pro_venta, ventas, add_vent, producto, pro_venta_error, cant_venta_error, unit_error, eliminar_2, unidad_total, ingresos} = useContext(Provider)

  return (
    <>
       <Menu></Menu>
    <div className="padre_venta">
        <div className="container_ventas">
          <div className="hijo_ventas">
            <div className="entrada">
              <input type="text" list="lista" id="producto" placeholder="" value={producto_venta} onChange={pro_venta}/>
              <label htmlFor="producto">producto a vender</label>
              <p>{pro_venta_error}</p>
              <datalist id="lista">
                {producto?.map(pro => {
                  return(
                    <option value={pro.pieza}>{pro.pieza}</option>
                  )
                })}
              </datalist>
            </div>
            <div className="entrada">
              <input type="number" id="cantidad" placeholder="" value={cantidad_venta} onChange={cant_venta}/>
              <label htmlFor="cantidad">cantidad a vender</label>
              <p>{cant_venta_error}</p>
            </div>
            <div className="entrada">
              <input type="text" id="unitario" placeholder="" value={unitario} onChange={unit_venta}/>
              <label htmlFor="unitario">precio unitario</label>
              <p>{unit_error}</p>
            </div>
          </div>
          <div className="ventas_registro">
            <p>total de ingresos: {ingresos}$</p>
            <p>total de unidades vendidas: {unidad_total}</p>
          </div>
          <button type="button" onClick={() => add_vent()}>resgistrar venta</button>
        </div>
        <div className="venta_table">
          <table>
            <thead>
              <tr>
                <th>fecha y hora</th>
                <th>id de venta</th>
                <th>nombre del producto</th>
                <th>cantidad vendida</th>
                <th>precio unitario</th>
                <th>precio total</th>
                <th>eliminar</th>
              </tr>
            </thead>
            <tbody>
              {ventas?.map(ven => {
                return(
                  <tr key={ven.id}>
                    <td>{ven.fecha}</td>
                    <td>{ven.id}</td>
                    <td>{ven.producto}</td>
                    <td>{ven.cantidad}</td>
                    <td>{ven.unitario}$</td>
                    <td>{ven.total}$</td>
                    <td><button onClick={() => eliminar_2(ven)}>X</button></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
    </div>
    </>
  )
}
