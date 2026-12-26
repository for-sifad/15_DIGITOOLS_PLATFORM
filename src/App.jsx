import axios from 'axios'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Stats from './components/States/States'
import Tools from './components/Tools/Tools'
import './index.css'
import { Suspense } from 'react'

const toolsPromise = axios.get('/tools.json').then((response) => response.data);

function App() {
  return (
    <>
      <header>
        <Navbar />
        <Hero />
      </header>
      <main>
        <Stats />
        <Suspense fallback={<div>Loading tools...</div>}>
          <Tools toolsPromise={toolsPromise} />
        </Suspense>
      </main>
    </>
  )
}

export default App
