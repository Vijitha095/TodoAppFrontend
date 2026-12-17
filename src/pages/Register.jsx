import React from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { userRegister } from '../API/fetchAPI';
import { useState } from 'react';
import {useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify';

function Register() {
    const [user,setUser]=useState({
        username:"",email:"",password:""
    })

    console.log(user);

    const navigate=useNavigate()

    const formSubmit=()=>{
        userRegister(user).then(res=>{
            console.log(res.data);
            toast("User registration successful")
            navigate('/')
        }).catch(err=>{
            console.log(err);
        })
    }
    
    return (
        <>
            <div className='d-flex flex-column justify-content-center align-items-center' style={{height:"500px"}}>
                <h2>Create Account</h2>
                <div className='w-50 p-5 border shadow rounded-3'>
                    <FloatingLabel controlId="uname" label="Username" className='mt-2'>
                        <Form.Control type="text" placeholder="..." onChange={(e)=>{setUser({...user,username:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="email" label="Email" className='mt-2'>
                        <Form.Control type="email" placeholder="..." onChange={(e)=>{setUser({...user,email:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="password" label="Password" className='mt-2'>
                        <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                    </FloatingLabel>

                    <div className='d-flex justify-content-center mt-2'>
                        <button className='btn btn-success' onClick={formSubmit}>Register</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Register