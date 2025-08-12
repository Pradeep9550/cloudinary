import {BrowserRouter, Routes, Route} from "react-router-dom"
import Upload from "./components/Upload";
import SecureUpload from "./components/SecureUpload";
import Home from "./Home";
import React from 'react'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/upload" element={<Upload />}/>
        <Route path="/secure-upload" element={<SecureUpload />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
