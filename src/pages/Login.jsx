import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import { userLogin } from '../API/fetchAPI';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Login() {

    const [user,setUser]=useState({
        username:"",password:""
    })

    const navigate=useNavigate()

    const formSubmit=()=>{
        userLogin(user).then(res=>{
            console.log(res.data);
            sessionStorage.setItem("token",res.data.token)
            toast("Login successful")
            navigate('/home')
        }).catch(err=>{
            console.log(err);
        })
    }

    return (
        <>
            <div className='d-flex flex-column justify-content-center align-items-center' style={{height:"500px"}}>
                <h2>Welcome Back</h2>
                <div className='w-50 p-5 border shadow rounded-3'>
                    <FloatingLabel controlId="uname" label="Username" className='mt-2'>
                        <Form.Control type="text" placeholder="..." onChange={(e)=>{setUser({...user,username:e.target.value})}}/>
                    </FloatingLabel>
                    
                    <FloatingLabel controlId="password" label="Password" className='mt-2'>
                        <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                    </FloatingLabel>

                    <div className='d-flex flex-column justify-content-center mt-2'>
                        <button className='btn btn-success' onClick={formSubmit}>Login</button>
                        <Link className='text-center' to={'/register'}>New User? SignUp</Link>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Login