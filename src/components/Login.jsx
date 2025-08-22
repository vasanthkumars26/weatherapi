import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = ({user=[]}) => {

const[euser,SetEuser] = useState("")
const[epass,SetEpass] = useState("")
const[ruser,SetRuser] = useState(true)
const navigate=useNavigate()
const lastuser = user.length > 0 ?user[user.length -1].name : "GUEST";

const handleuser = ()=>{
    let found = false;

    user.forEach((item)=>{
        if(item.name === euser && item.pass === epass){
            found=true;
            navigate("/weather",{state:{user:euser}}
            )
            alert("Login Suucessful!")
            
        }
    })
    if(found == false){
        SetRuser(false)
    }
}


  return (
    <div className='bg-gray-100 rounded-xl p-5 py-10 m-10 shadow-lg h-[60%] mt-[7%]'>
        <h1 className='text-3xl font-bold'>HELLO! <span className='text-red-500'> {lastuser.toUpperCase()} </span> </h1>
       {ruser? <h1 className='text-xl font-semibold mt-4  text-green-500'>Let's Get Started by Login!!</h1>:
       <h1 className='text-xl font-semibold p-3 mt-4  text-red-500  bg-red-200'>SignUp Before Login!!</h1>}<br /><br />
        <input onChange={(e)=>SetEuser(e.target.value)} className='border border-gray-200 p-3 rounded-md w-[40%]' type="text" placeholder='Name..' /><br /><br />
        <input onChange={(e)=>SetEpass(e.target.value)} className='border border-gray-200 p-3 rounded-md w-[40%]'  type="password" placeholder='Password..' /><br /><br />
        <button onClick={handleuser} className='bg-yellow-400 text-black font-semibold p-2 rounded-lg' >Login</button>
        <p className='mt-3'>Don't have an account?<Link to={"/signup"}  className='underline'>Signup here</Link></p>
    </div>
  )
}

export default Login