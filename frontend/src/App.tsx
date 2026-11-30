import { Route, Routes } from 'react-router'
import './App.css'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return <>
  <Routes>
    <Route path = "/" element={<MainPage />} /> 
    <Route path = "/login/*" element={<LoginPage />} /> 
    <Route path = "/signup/*" element={<RegisterPage />} /> 
    <Route path = "/*" element={<NotFoundPage />} /> 
    
  </Routes>
  
  
  </>
}

export default App