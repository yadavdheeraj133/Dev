import Navbar from './components/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login.jsx'
import Homepage from './Homepage.jsx'
import Cta from './components/Cta.jsx'
import Footer from './components/Footer.jsx'

const App = () => {
  return (
    <div className=' w-full min-h-screen overflow-x-hidden overflow-y-hidden bg-[rgba(229,218,215,1)] '>

    <Navbar />
    
   <Routes>
   <Route path='/' element={ <Homepage/> } />
   <Route path='/login' element={ <Login/> } />
  </Routes>
   <Cta />
   <Footer />
   </div>
  )
}

export default App