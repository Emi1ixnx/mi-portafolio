import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Proyectos from './components/Proyectos'

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Hero />
        <Proyectos />
      </main>
    </>
  )
}

export default App