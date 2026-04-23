import { useState } from 'react'
import Dashboard from './componts/Dashboard'
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProjectInfo from './componts/ProjectInfo';

function App() {



  return (
    <>
    <BrowserRouter>
    <Routes>
      
      <Route path='/' element={<Dashboard/>}></Route>
      <Route path='/project/:ID' element={<ProjectInfo/>}></Route>
      
    </Routes>
    
    
    </BrowserRouter>
     
        
      


      
      
    </>
  )
}

export default App
