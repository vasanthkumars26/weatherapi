import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signup = ({user,setUser}) => {

const [euser,SetEuser] = useState("")
const [epass,SetEpass] = useState("")
const navigate = useNavigate()

const handleAdd = ()=>{
    setUser([...user,{name: euser, pass: epass}])
    navigate("/")
}

  return (
    <div className='bg-gray-100 rounded-xl p-5 py-10 m-10 shadow-lg h-[60%] mt-[7%]'>
        <h1 className='text-3xl font-semibold text-blue-800'>Hello user! Regiter Here👇🏼..</h1><br /><br />
        <input onChange={(e)=>SetEuser(e.target.value)} className='border border-gray-200 p-3 rounded-md w-[40%]' type="text" placeholder='Name..' /><br /><br />
        <input onChange={(e)=>SetEpass(e.target.value)} className='border border-gray-200 p-3 rounded-md w-[40%]'  type="text" placeholder='Password..' /><br /><br />
        <input className='border border-gray-200 p-3 rounded-md w-[40%]'  type="text" placeholder='Confirm Password..' /><br /><br />
        <button onClick={handleAdd} className='bg-yellow-400 text-black font-semibold p-2 rounded-lg' >Signup</button>
        <p className='mt-3'>Already Acoount exists!<Link to={"/"} className='underline'>Login here</Link></p>
    </div>
  )
}

export default Signup