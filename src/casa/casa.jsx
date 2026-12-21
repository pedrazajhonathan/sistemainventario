import { Home } from "../Home/home"
import './casa.css'
import { Menu } from "../menu/menu"

export const Casa = () => {
  return (
    <div className="contenedor">
        <Menu></Menu>
        <Home></Home>
    </div>
  )
}
