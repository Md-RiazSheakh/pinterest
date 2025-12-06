import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const UserLogin = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [hasError, setHasError] = useState(false)

    const navigate = useNavigate()
    
    const handleSubmit = (e)=>{
      setHasError(false)
        e.preventDefault()
        axios.post("http://localhost:3000/api/user/login",{
            email:email,password:password
        },{withCredentials:true})
        .then((res)=>{
            console.log(res)
            navigate("/user/profile")
            setHasError(false)
        })
        .catch((err)=>{
            console.log(err.response.data.msg)
            setError(err.response.data.msg)
            setHasError(true)
        })
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="bg-white w-full max-w-sm p-8 rounded-xl shadow-lg text-center">
        {/* Logo */}
        <div className='flex justify-center'>
        <img className='w-12' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvPxKcdZEp5H183CvBFGwoGVpctSGXZ5dXhA&s" alt="" />
        </div>

        <h2 className="mt-2 text-xl font-bold">Welcome To Pinterest</h2>

        {hasError&&<p className='text-red-500'>{error}</p>}

        {/* Inputs */}
        <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none"
            onChange={(e)=>{setEmail(e.target.value)}}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none"
            onChange={(e)=>{setPassword(e.target.value)}}
          />

            {/* Sign up button */}
            <button type='submit' className="w-full bg-red-600 text-white py-3 rounded-full font-semibold hover:opacity-90">
            Login My Account
            </button>
        </form>

        <p className='text-xs my-3 w-70 mx-auto'>By continuing, you agree to Pinterest's <span className='font-bold'>Terms of Service, Privacy policy.</span></p>

        <hr className='w-40 mx-auto border-t border-gray-300'/>

        <p className="text-xs mt-2 text-gray-600">
          Not have an account? <Link to="/" className="text-blue-600">register</Link>
        </p>

      </div>
    </div>
  )
}

export default UserLogin
