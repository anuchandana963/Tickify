import './App.css'

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Stopwatch from './Components/Stopwatch'
import Time from './Components/Time'
import Timer from './Components/Timer'

function App() {
 

   return (
    <BrowserRouter>

        <Header/>
       
          <Routes>
            <Route path="/time" element={<Time />} />
            <Route path="/stopwatch" element={<Stopwatch />} />
            <Route path="/timer" element={<Timer />} />
          </Routes>
     

    </BrowserRouter>
   )
}

export default App
