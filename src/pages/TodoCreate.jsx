import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { todoCreate } from '../API/fetchAPI';

function TodoCreate() {
    const [todo,setTodo]=useState({
        title:"",content:"",due_date:""
    })

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    console.log(todo);

     const header={
        "Content-type":"application/json",
        "Authorization":`Token ${sessionStorage.getItem("token")}`
    }

    const cur_date=new Date().toISOString().split("T")[0]
    console.log(cur_date);
    
    const formSubmit=()=>{
        todoCreate(todo,header).then(res=>{
            console.log(res.data);
            handleClose()
            
        }).catch(err=>{
            console.log(err);
            
        })
    }
    

    return (
        <>

            <button className='btn btn-primary' onClick={handleShow}>Add Todo</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Todo</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <FloatingLabel controlId="title" label="Title" className='mt-2'>
                        <Form.Control type="text" placeholder="..." onChange={(e)=>{setTodo({...todo,title:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="content" label="Content" className='mt-2'>
                        <Form.Control type="text" placeholder="..." onChange={(e)=>{setTodo({...todo,content:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="due_date" label="Due Date" className='mt-2'>
                        <Form.Control type="date" min={cur_date} placeholder="..." onChange={(e)=>{setTodo({...todo,due_date:e.target.value})}}/>
                    </FloatingLabel>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={formSubmit}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>


        </>
    )
}

export default TodoCreate