import React from 'react'
import './App.css'
import { Link, Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div className='App p-5'>
      <h1 className='m-3'>Upload files using Cloudinary Service in MERN stack projects</h1>
      <Link to="/" className='m-3 border p-2'>Home</Link>
      <Link to="/upload" className='m-3 border p-2'>Upload</Link>
      <Link to="/secure-upload" className='m-3 border p-2'>Secure-Upload</Link>
      <br />
      <br />
      <Outlet />
    </div>
  )
}

export default Home
