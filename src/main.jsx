import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import  {Home} from './Home/home'
import { Context } from './context/Context'

createRoot(document.getElementById('root')).render(
  <Context>
    <StrictMode>
      < Home/>
    </StrictMode>,
  </Context>
)
