import Homepage from './pages/Homepage/Homepage'
import Contractor from './pages/Contractor/Contractor'

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  return pathname === '/contractor' ? <Contractor /> : <Homepage />
}

export default App
