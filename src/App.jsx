import { useEffect } from "react"
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      delay: 200,
      easing: 'ease-in-out'
    });
  }, []);
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
    </div>
  )
}

export default App