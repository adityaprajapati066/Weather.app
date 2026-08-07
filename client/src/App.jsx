
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Footer from "./components/Footer"
import Section from "./components/Section"
import Section1 from "./components/Section1"


function App() {


  return (
     <BrowserRouter>
      
        <Navbar />
        
          <Routes>
            <Route path="/" element={<Home/>}/>
          </Routes>
        
        <Footer />
      <Section />
      <Section1/>
    </BrowserRouter>
  )
}

export default App
