import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const UserRegister = () => {
    const [userName, setUserName] = useState("")
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()
    
    const handleSubmit = (e)=>{
        e.preventDefault()
        axios.post("http://localhost:3000/api/user/register",{
            userName:userName,fullName:fullName,email:email,password:password
        })
        .then((res)=>{
            console.log(res)
            navigate("/user/login")
        })
        .catch((err)=>{
            console.log(err)
        })
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="bg-white w-full max-w-sm p-8 rounded-xl shadow-lg text-center">
        {/* Logo */}
        <div className='flex justify-center'>
        <img className='w-12' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvPxKcdZEp5H183CvBFGwoGVpctSGXZ5dXhA&s" alt="" />
        </div>

        <h1 className="mt-2 text-3xl font-semibold text-zinc-700 tracking-tighter  capitalize">create new account</h1>

        {/* Inputs */}
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          <input
            type="text"
            placeholder="username"
            className="w-full px-3 py-2 border border-gray-300 rounded-md block focus:outline-none"
            onChange={(e)=>{setUserName(e.target.value)}}
          />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md block focus:outline-none"
            onChange={(e)=>{setFullName(e.target.value)}}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md block focus:outline-none"
            onChange={(e)=>{setEmail(e.target.value)}}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-3 py-2 border border-gray-300 rounded-md block focus:outline-none"
            onChange={(e)=>{setPassword(e.target.value)}}
          />

            {/* Sign up button */}
            <button type='submit' className="w-full bg-red-600 text-white py-3 mt-3 rounded-full font-semibold hover:opacity-90">
            Create New Account
            </button>
        </form>

        {/* Facebook Button */}
        <button className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold mt-3">
          Continue with Facebook
        </button>

        {/* Google Button */}
        <button className="w-full bg-white text-gray-700 border border-gray-300 py-3 rounded-full font-semibold mt-3">
          Continue with Google
        </button>

        <p className='text-xs my-3 w-70 mx-auto'>By continuing, you agree to Pinterest's <span className='font-bold'>Terms of Service, Privacy policy.</span></p>

        <hr className='w-40 mx-auto border-t border-gray-300'/>

        <p className="text-xs mt-4 text-gray-600">
          Already have an account? <Link to="/user/login" className="text-blue-600">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default UserRegister
