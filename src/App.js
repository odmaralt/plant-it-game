import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import  HomePage from "../src/components/HomePage/HomePage.js";
import { useEffect } from "react";
function App() {
    useEffect(() => {
      document.title = "PlantIt";
    }, []);
  
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    );
  }
  
  export default App;