import React, { useEffect, useState } from 'react'
import Cookies from "js-cookie"
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import picture from '../../assets/react.svg'
import { HiPencil } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";

const UserProfile = () => {
  const [postText, setPostText] = useState("")
  const [file, setFile] = useState(null)
  const [getPosts, setGetPosts] = useState([])
  const [previewUrl, setPreviewUrl] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [message, setMessage] = useState(null)
  const [userName, setUserName] = useState("")
  const [fullName, setFullName] = useState("")
  const [popName, setPopName] = useState(false)
  const [logo, setLogo] = useState(picture)
  const [fileLogo, setFileLogo] = useState(null)
  
  const navigate = useNavigate()

  const handleLogout = ()=>{
    Cookies.remove("token")
    Cookies.remove("userName")
    Cookies.remove("fullName")
    navigate("/user/login")
  }

  useEffect(()=>{
    axios.get("http://localhost:3000/api/user/profile",{withCredentials:true})
    .then((res)=>{
      console.log(res.data.user)
      setGetPosts(res.data.user.posts)
      setUserName(res.data.user.userName)
      setFullName(res.data.user.fullName)
    })
    .catch((err)=>{
      console.log(err)
    })
  },[])

  const handlePostUpload = (e)=>{
    e.preventDefault()
    if (!file && !postText.trim()) {
      setMessage({ type: 'error', text: 'Please add a caption or select an image.' })
      return
    }

    setUploading(true)
    setUploadProgress(0)
    setMessage(null)

    const formData = new FormData()
    formData.append("postText", postText)
    if (file) formData.append("image", file)

    axios.post("http://localhost:3000/api/user/profile", formData, {
      withCredentials: true,
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          setUploadProgress(percent)
        }
      }
    })
    .then((res)=>{
      // server returns `profile` on success
      if (res.data && res.data.profile) {
        setGetPosts(prev => [res.data.profile, ...prev])
        setMessage({ type: 'success', text: 'Post uploaded successfully.' })
        setPostText("")
        setFile(null)
        setPreviewUrl(null)
      } else {
        setMessage({ type: 'success', text: 'Uploaded.' })
      }
    })
    .catch((err)=>{
      console.error(err)
      setMessage({ type: 'error', text: err?.response?.data?.msg || 'Upload failed' })
    })
    .finally(()=>{
      setUploading(false)
      setUploadProgress(0)
    })
  }

  const handlepop = ()=>{
    setPopName(!popName)
  }

  const fileHandler = (e)=>{
    setFileLogo(e.target.files[0])
    setLogo(URL.createObjectURL(e.target.files[0]))
  }
  const handleLogo = (e)=>{
    e.preventDefault()
    console.log("working form")
  }

  return (
    <div className="min-h-screen p-4 bg-gray-100">
        <div className='w-[80%] mx-auto'>
      
      {/* TOP PROFILE HEADER */}
      <div className="bg-white shadow-sm py-10 flex flex-col items-center">
        
        <div className='relative'>
        {/* Profile Image */}
        <img
          src="https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg"
          className="w-28 h-28 rounded-full object-cover"
          alt="profile"
          />
          <div className='bg-zinc-200 absolute bottom-0 right-0 h-8 w-8 p-2 rounded-full'>
            <HiPencil onClick={handlepop} className='h-full w-full'/>
          </div>
          </div>
          {popName && <div className='absolute top-0 left-0 flex justify-center items-center bg-black/50 w-full h-screen'>
           <div className='bg-white shadow-2xl w-[50%] rounded-2xl p-6 h-[40%]'>
            <div>
            <IoClose className='text-2xl' onClick={handlepop}/>
            </div>
            <div className='flex flex-col justify-center items-center'>
              <img className='w-40 h-40 border rounded-lg' src={logo} alt="" />
            <form className='w-[50%]' onSubmit={handleLogo}>
              <input type="file" onChange={(e)=>{fileHandler(e)}} className='file:border-2 file:p-1 my-4 file:px-2'/>
              <button type='submit' className='bg-red-700 rounded-full w-full py-1 text-white'>Submit</button>
            </form>
            </div>
          </div>
          </div>}

        {/* Username */}
        <h2 className="mt-3 text-xl font-semibold">{fullName}</h2>
        <p className="text-gray-500">@{userName}</p>

        {/* Tagline + Description */}
        <p className="text-gray-600 text-sm mt-1">Lorem ipsum dolor sit amet consectetur adipisicing.</p>
        <p className="text-gray-600 text-sm">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cumque.</p>

        {/* Button */}
        <button onClick={()=>{handleLogout()}} className="mt-4 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded">
          Logout
        </button>

        <form onSubmit={handlePostUpload} className="w-full max-w-xl mt-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700">Caption</label>
              <input
                type="text"
                placeholder='Write a caption...'
                className='mt-1 block w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-200'
                onChange={(e)=>{setPostText(e.target.value)}}
                value={postText}
                disabled={uploading}
              />
            </div>

            <div className="flex-shrink-0">
              <label className="inline-flex items-center justify-center w-36 h-36 bg-gray-100 border rounded cursor-pointer overflow-hidden">
                {previewUrl ? (
                  <img src={previewUrl} alt="preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-gray-500">Select Image</span>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e)=>{
                    const f = e.target.files && e.target.files[0] ? e.target.files[0] : null
                    setFile(f)
                    if (f) {
                      const url = URL.createObjectURL(f)
                      setPreviewUrl(url)
                    } else {
                      setPreviewUrl(null)
                    }
                  }}
                  disabled={uploading}
                />
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <button type='submit' disabled={uploading} className={`bg-blue-500 text-white px-4 py-2 rounded ${uploading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-600'}`}>
              {uploading ? `Uploading (${uploadProgress}%)` : 'Upload'}
            </button>
            <button type='button' onClick={()=>{ setPostText(''); setFile(null); setPreviewUrl(null); setMessage(null); }} className="text-sm text-gray-600">Clear</button>
            {message && (
              <div className={`text-sm ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{message.text}</div>
            )}
          </div>
        </form>
      </div>

      {/* CONTENT BELOW HEADER */}
      <div className="p-10 flex flex-wrap gap-4">
        {getPosts.map((postData)=>(
          <div key={postData._id} className="bg-white rounded-xl shadow-md w-53 overflow-hidden">
            <img
              src={postData.image}
              className="w-full h-72 object-cover"
              alt="design"
            />
            <div className="p-3 text-sm text-gray-700">{postData.postText}</div>
            <div className="p-3 flex gap-2">
              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
                onClick={async ()=>{
                  try{
                    await axios.delete('http://localhost:3000/api/user/profile', { params: { id: postData._id, image: postData.image }, withCredentials:true })
                    // remove from local state
                    setGetPosts(prev => prev.filter(p => p._id !== postData._id))
                  }catch(err){
                    console.error(err)
                  }
                }}
              >Delete</button>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>

  )
}

export default UserProfile
