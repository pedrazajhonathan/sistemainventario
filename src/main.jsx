import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Ventas } from './ventas/Ventas'
import { Context } from './context/Context'
import { Casa } from './casa/casa'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: "/",
    element:<Casa></Casa>
  },
  {
    path:"/venta",
    element: <Ventas></Ventas>
  }
])

createRoot(document.getElementById('root')).render(
  <Context>
    <StrictMode>
      < RouterProvider router={router}/>
    </StrictMode>,
  </Context>
)
