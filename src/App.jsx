import './App.css'
import {Routes,Route} from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import './bootstrap.min.css'
import {ToastContainer} from 'react-toastify'
import Home from './pages/Home'


function App() {

  return (
    <>

      <Routes>
        <Route path='/register' element={<Register/>}/>
        <Route path='/' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
      </Routes>
      <ToastContainer position='top-center' autoClose={4000} closeOnClick pauseOnHover/>
      
    </>
  )
}

export default App
