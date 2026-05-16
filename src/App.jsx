
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import HeroSection from './pages/component/Herosection'
import About from './pages/component/About'
import HomePage from './pages/homepage/Homepage'



function App() {

  return (
   <BrowserRouter>
   <Routes>
   
    <Route path='/Herosection' element={<HeroSection/>}/>
    <Route path='/' element={<HomePage />}/>
    <Route path='/About' element={<About/>}/>
   </Routes>
   </BrowserRouter>

  )
}

export default App
