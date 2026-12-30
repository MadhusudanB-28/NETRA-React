import { useState, useEffect } from 'react'
import Header from './Components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './Components/Kpi'
import Fleet from './Components/Fleet'
import './App.css'
 
function App() {
 
    const [rovers, setRovers] = useState(initialRovers);
 
  return (
    <>
      <Header></Header>
      <main className='page'>
          <Kpi rovers={rovers}></Kpi>
          <Fleet rovers={rovers}></Fleet>
      </main>
 
    </>
  )
}
 
export default App