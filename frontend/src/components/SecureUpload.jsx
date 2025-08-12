import axios from 'axios';
import React, { useState } from 'react';

const SecureUpload = () => {
  const [img, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  // Upload image or video to Cloudinary using signed upload
  const uploadFile = async (type, timestamp, signature) => {
    const folder = type === 'image' ? 'image' : 'video';
    const data = new FormData();
    data.append('file', type === 'image' ? img : video);
    data.append('timestamp', timestamp);
    data.append('signature', signature);
    data.append('api_key', import.meta.env.VITE_CLOUDINARY_API_KEY);
    data.append('folder', folder);

    try {
      const resourceType = type === 'image' ? 'image' : 'video';
      const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

      const api = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

      const res = await axios.post(api, data);
      const { secure_url } = res.data;
      console.log(`${type} uploaded:`, secure_url);
      return secure_url;
    } catch (error) {
      console.error(`Upload failed for ${type}:`, error);
    }
  };

  // Get Cloudinary upload signature from backend
  const getSignatureForUpload = async (folder) => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/sign-upload`, {
        folder,
      });
      return res.data;
    } catch (error) {
      console.error('Error getting signature:', error);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Get signatures
      const imgSig = await getSignatureForUpload('image');
      const videoSig = await getSignatureForUpload('video');

      if (!imgSig || !videoSig) {
        throw new Error('Could not get upload signatures.');
      }

      const { timestamp: imgTimestamp, signature: imgSignature } = imgSig;
      const { timestamp: videoTimestamp, signature: videoSignature } = videoSig;

      // Upload files to Cloudinary
      const imgUrl = await uploadFile('image', imgTimestamp, imgSignature);
      const videoUrl = await uploadFile('video', videoTimestamp, videoSignature);

      // Save URLs to backend
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/video`, {
        imgUrl,
        videoUrl,
      });

      // Reset state
      setImage(null);
      setVideo(null);
      alert('Upload successful!');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. See console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto' }}>
      <h2>Secure Upload to Cloudinary</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="video">Video:</label>
          <br />
          <input
            className="border"
            type="file"
            accept="video/*"
            id="video"
            onChange={(e) => setVideo(e.target.files[0])}
            disabled={loading}
          />
        </div>
        <br />
        <div>
          <label htmlFor="img">Image:</label>
          <br />
          <input
            className="border"
            type="file"
            accept="image/*"
            id="img"
            onChange={(e) => setImage(e.target.files[0])}
            disabled={loading}
          />
        </div>
        <br />
        <button type="submit" disabled={loading || !img || !video}>
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
    </div>
  );
};

export default SecureUpload;































// import React, { useState } from "react";
// import axios from "axios";

// const SecureUpload = () => {
//   const [img, setImage] = useState(null);
//   const [video, setVideo] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Get signature from backend
//   const getSignatureForUpload = async (folder) => {
//     const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/sign-upload`, { folder });
//     return res.data;
//   };

//   // Upload file to Cloudinary signed endpoint
//   const uploadFile = async (type, timestamp, signature) => {
//     const folder = type === "image" ? "image" : "video";
//     const file = type === "image" ? img : video;
//     const data = new FormData();
//     data.append("file", file);
//     data.append("timestamp", timestamp);
//     data.append("signature", signature);
//     data.append("api_key", import.meta.env.VITE_CLOUDINARY_API_KEY);
//     data.append("folder", folder);

//     const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
//     const resourceType = type === "image" ? "image" : "video";
//     const url = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

//     const res = await axios.post(url, data);
//     return res.data.secure_url;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!img || !video) return alert("Please select both image and video");

//     try {
//       setLoading(true);

//       // Get signatures for image and video
//       const imgSig = await getSignatureForUpload("image");
//       const videoSig = await getSignatureForUpload("video");

//       // Upload files
//       const imgUrl = await uploadFile("image", imgSig.timestamp, imgSig.signature);
//       const videoUrl = await uploadFile("video", videoSig.timestamp, videoSig.signature);

//       // Save URLs to backend
//       await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/video`, { imgUrl, videoUrl });

//       alert("Upload successful!");
//       setImage(null);
//       setVideo(null);
//     } catch (error) {
//       console.error(error);
//       alert("Upload failed, check console.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: "auto" }}>
//       <h2>Upload Image and Video</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Image:</label>
//           <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} disabled={loading} />
//         </div>
//         <div>
//           <label>Video:</label>
//           <input type="file" accept="video/*" onChange={e => setVideo(e.target.files[0])} disabled={loading} />
//         </div>
//         <button type="submit" disabled={loading || !img || !video}>
//           {loading ? "Uploading..." : "Upload"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default SecureUpload;

