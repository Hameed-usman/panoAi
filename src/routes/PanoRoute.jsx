import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import Analyzing from '../pages/Analyzing.jsx'
import Result from '../pages/Result.jsx'
import Login from '@/pages/Login.jsx'
import Signup from '@/pages/Signup.jsx'

const PanoRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/analyzing" element={<Analyzing />} />
      <Route path="/result" element={<Result />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

    </Routes>
  )
}

export default PanoRoute
