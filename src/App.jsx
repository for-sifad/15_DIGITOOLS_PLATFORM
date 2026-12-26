import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Stats from './components/States/States'
import './index.css'

function App() {
  return (
    <>
      <header>
        <Navbar />
        <Hero />
      </header>
      <main>
        <Stats />
      </main>
    </>
  )
}

export default App
