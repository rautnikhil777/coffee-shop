import './App.css'
import Contact from './components/Contact'
import Customizer from './components/Customizer'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Home from './components/Home'
import Loyalty from './components/Loyalty'
import Menu from './components/Menu'
import Navbar from './components/Navbar'
import Testimonials from './components/Testimonials'

function App() {
  return (
    <div className="App">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Sections */}
      <Home />
      <Menu />
      <Customizer />
      <Loyalty />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
