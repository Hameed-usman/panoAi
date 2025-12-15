import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import PanoRoute from './routes/PanoRoute.jsx'
import Background from './components/Background'

const App = () => {
  return (
    <Background>
      <BrowserRouter>
        <PanoRoute />
      </BrowserRouter>
    </Background>
  )
}

export default App