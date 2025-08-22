
import { useState } from 'react'
import './App.css'
import Weatherapi from './components/Weatherapi'
import { Route,Routes } from 'react-router-dom'
import Login from './components/Login'
import Signup from './components/Signup'

function App() {
  
  const [user,setUser] = useState([])

  return (
    <>
    <Routes>
      <Route path="/" element={<Login user={user} setUser={setUser}/>} />
      <Route path="/weather"  element={<Weatherapi  />}/>
      <Route path="/signup" element={<Signup user={user} setUser={setUser}/>} />
      </Routes>
    </>
  )
}

export default App
