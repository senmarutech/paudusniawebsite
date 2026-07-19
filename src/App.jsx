import { useEffect } from "react"
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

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
    </div>
  )
}

export default App