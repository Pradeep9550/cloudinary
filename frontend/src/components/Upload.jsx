import React, { useState } from 'react'
import axios from "axios"

const Upload = () => {
  const [img, setImage] = useState(null)
  const [video, setVideo]  = useState(null)
  const [loading, setLoading]  = useState(false)

  // console.log(img)a
  // console.log(video)

  // console.log(process.env.VITE_CLOUD_NAME)   // for react app  for frontend
  // console.log(import.meta.env.VITE_CLOUD_NAME)  // for vite app...

  

  const uploadFile = async(type)=>{
    const data = new FormData();
    data.append("file", type === 'image' ? img : video)
    data.append("upload_preset", type === 'image' ? 'image_preset' : 'video_preset')
    try {
      const resourceType = type === 'image' ? 'image' : 'video'
      const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
      const api = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

      const res = await axios.post(api, data);
      const { secure_url } = res.data;
      console.log(secure_url)
      return secure_url;
    } catch (error) {
      console.log(error)
    }    
  }

  const handleSubmit = async (e) =>{
    e.preventDefault();
    try {
      setLoading(true)

      //upload image
      const imgUrl = await uploadFile('image')

      //upload video
      const videoUrl = await uploadFile('video')

      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/video`, { imgUrl ,videoUrl})

      setImage(null)
      setVideo(null)

    } catch (error) {
      console.log(error)
    }

  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="video">Video:</label>
          <br />
          <input 
            className='border'
            type="file"
            accept='video/*'
            id='video'
            onChange={(e) =>setVideo((prev) => e.target.files[0])} 
            />
        </div>
        <br />
        <div>
          <label htmlFor="img">Image:</label>
          <br />
          <input 
            className='border'
            type="file"
            accept='image/*'
            id='img'
            onChange={(e) => setImage((prev) => e.target.files[0])}
            />
        </div>
        <br />
        <button type='submit'>Upload</button>
      </form>
    </div>
  )
}

export default Upload
