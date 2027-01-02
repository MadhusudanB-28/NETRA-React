import { useState, useEffect } from 'react'
import Header from './Components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './Components/Kpi'
import Dashboard from './Components/Dashboard'
import Fleet from './Components/Fleet'
import './App.css'
import Alerts from './Components/Alerts'
import RoverCRUD from './Components/RoverCRUD'


function App() {

  const [rovers, setRovers] = useState(initialRovers);

     // Simulate rover telemetry
    useEffect(() => {
      const timer = setInterval(() => {
          setRovers(previousRovers => {
              return previousRovers.map(rover => ({
                  ...rover,
                  battery: Math.round((Math.max(0, rover.battery - Math.random() * 0.2) + Number.EPSILON) * 100) / 100,
                  temperature: Math.round((rover.temperature + (Math.random() - 0.5) * 0.5 + Number.EPSILON) * 100) / 100
                }));
          });
      }, 2000);

      // Cleanup interval
      return () => clearInterval(timer);

    }, []);

    

  
  return (
    <>
      <Header></Header>
      <main className='page'>
         
          <>

              <Kpi rovers={rovers}></Kpi>
              <Dashboard></Dashboard>
              <Fleet rovers={rovers}></Fleet>  
              <Alerts rovers={rovers}></Alerts>     
              <RoverCRUD rovers={rovers} setRovers={setRovers}></RoverCRUD>      
          </>

         
      </main>

      <footer>
        &copy; 2026 NETRA  All Rights Reserved by Dr.Velmurugan A K
   </footer>
    </>
  )
}

export default App
