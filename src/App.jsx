import About from "./components/About"
import Contact from "./components/contact"
import Services from "./components/Services"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import './App.css'
const App = () => {
  return (
    <>
      <div className="container-fluid body">
        <Navbar/>
       <Hero/>
      <About/>
      <Services/>
     <Contact/>
      </div>
    </>
  )
}

export default App
