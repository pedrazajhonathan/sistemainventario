import './menu.css'
import { useContext } from 'react'
import { Provider } from '../context/contextProvider'
import { Link } from 'react-router-dom'

export const Menu = () => {


    const {total, venta_total} = useContext(Provider)

  return (
        <div className="padre_menu">
            <div className="contenedor_menu">
                <div className="hijo_menu">
                <h1>sistema de inventario</h1>
                <p>desarrolado por @jhona</p>
            </div>
            <div className="hijo_menu">
                <Link className='link' to={'/'}>
                    <h1>inventario</h1>
                </Link>
                <Link className='link' to={'/venta'}>
                    <h1>ventas realizadas</h1>
                </Link>
            </div>
            </div>
            <div className="hijo_two">
                 <p>total de ventas realizadas: {venta_total}</p>
                 <p>total de productos: {total}</p>
            </div>
        </div>
  )
}
