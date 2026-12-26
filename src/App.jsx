import axios from 'axios'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Stats from './components/States/States'
import Tools from './components/Tools/Tools'
import './index.css'
import { Suspense, useState } from 'react'
import Steps from './components/Steps/Steps'
import Pricing from './components/Pricing/Pricing'

const toolsPromise = axios.get('/tools.json').then((response) => response.data);

function App() {
    const [carts, setCarts] = useState([]);

  return (
    <>
      <header>
        <Navbar carts={carts} />
        <Hero />
      </header>
      <main>
        <Stats />
        <Suspense fallback={<div>Loading tools...</div>}>
          <Tools toolsPromise={toolsPromise} carts={carts} setCarts={setCarts}/>
        </Suspense>
        <Steps />
        <Pricing />
      </main>
    </>
  )
}

export default App
