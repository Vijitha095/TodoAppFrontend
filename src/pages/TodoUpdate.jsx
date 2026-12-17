import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { getTodo,todoUpdate } from '../API/fetchAPI';
import { useEffect } from 'react';


function TodoUpdate({ id }) {
    console.log(id);

    const [todo, setTodo] = useState({
        title: "", content: "", due_date: "", status: ""
    })

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const header = {
        "Content-type": "application/json",
        "Authorization": `Token ${sessionStorage.getItem("token")}`
    }

    useEffect(() => {
        getTodo(id, header).then(res => {
            console.log(res.data);
            setTodo(res.data)
        }).catch(err => {
            console.log(err);

        })
    }, [])

    console.log(todo);
    

    const formSubmit=()=>{
        todoUpdate(id,todo,header).then(res=>{
            console.log(res.data);
            handleClose()
        }).catch(err=>{
            console.log(err);
        })

    }


    return (
        <>
            <button className='btn btn-warning' onClick={handleShow}>Update</button>



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Todo</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <FloatingLabel controlId="title" label="Title" className='mt-2'>
                        <Form.Control type="text" placeholder="..." value={todo.title} onChange={(e)=>{setTodo({...todo,title:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="content" label="Content" className='mt-2'>
                        <Form.Control type="text" placeholder="..." value={todo.content} onChange={(e)=>{setTodo({...todo,content:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="due_date" label="Due Date" className='mt-2'>
                        <Form.Control type="date" placeholder="..." value={todo.due_date} onChange={(e)=>{setTodo({...todo,due_date:e.target.value})}}/>
                    </FloatingLabel>
                    <Form.Select aria-label="Default select example" className='mt-2' value={todo.status} onChange={(e)=>{setTodo({...todo,status:e.target.value})}}>
                        <option disabled selected>--select--</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </Form.Select>


                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary"  onClick={formSubmit}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>

        </>
    )
}

export default TodoUpdate