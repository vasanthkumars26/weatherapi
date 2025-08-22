import React, { useState } from 'react'
import axios from "axios";

const Weatherapi = () => {

const [city,setCity] = useState([])

const [weather,setWeather] = useState("")
const [temp,Settemp] = useState("")
const [desc,setDesc] = useState("")
const [searchedcity,SetsearchedCity] = useState("")

const getWeather = ()=>{
  var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=14a88d9e2dcf7b1b92778eb9df58ea19`)
  weatherData.then((success)=>{
    console.log(success.data)
    setWeather(success.data.weather[0].main)
    setDesc(success.data.weather[0].description)
    Settemp(success.data.main.temp)
    
    SetsearchedCity(city)
    setCity("")
  })
}

  return (
    <div className='m-20  bg-gray-200 rounded-xl p-5 py-10 shadow-lg'>
      <h1 className='mb-2 font-bold text-3xl'>Weather Report⛈️ </h1>
      <p className='text-xl'>I can give you a weather report about your city!</p><br /><br />
      <input value={city} onChange={(e)=>setCity(e.target.value)} type="text" className=' border 
        border-s-gray-300 bg-black text-white backdrop-blur-sm opacity-40 p-3 rounded-xl w-[50%]'
         placeholder='Enter your city..' required /><br /><br />
      <button onClick={getWeather} className=' w-24 bg-black p-2 rounded-lg text-white'>
        Get Report
      </button>
      <div className='justify-items-start bg-black rounded-2xl shadow-md text-white  lg:w-[30%] p-6  lg:ml-[40%] mt-5 text-lg font-bold gap-y-2'>
      <p className='text-3xl text-red-500 mb-3' >{searchedcity}</p>
      <p className='mt-2'>Weather: <span className='text-green-500'> {weather} </span> </p>
      <p className='mt-2'>Temparature: <span  className='text-green-500'> {temp}  </span></p>
      <p className='mt-2'>Description: <span  className='text-green-500'> {desc} </span></p>
    </div>
    </div>
  )
}

export default Weatherapi