import React from 'react'
import Homepage from './Project/Homepage'
import Signup from './Project/Signup'
import Firstpage from './Project/Firstpage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Serial from './Project/Serial'
import Sports from './Project/Sports'
function App() {
  return (
    <div>
      
        <Routes>
          <Route path='/' element={<Firstpage />} />
          <Route path='/Signup' element={<Signup />} />
          <Route path='/homepage' element={<Homepage />} />
          <Route path='/home' element={< Firstpage />} />
          <Route path='/serial' element={< Serial />} />
          <Route path='/sports' element={< Sports />} />
        </Routes>
     

    </div>
  )
}
export default App

