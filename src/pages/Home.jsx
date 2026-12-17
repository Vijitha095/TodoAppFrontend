import React from 'react'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import { todoList } from '../API/fetchAPI'
import { useEffect,useState } from 'react'
import TodoCreate from './TodoCreate'
import { todoDelete } from '../API/fetchAPI'
import {toast} from 'react-toastify'
import TodoUpdate from './TodoUpdate'

function Home() {

    const [todos,setTodos]=useState([])

    const header={
        "Content-type":"application/json",
        "Authorization":`Token ${sessionStorage.getItem("token")}`
    }

    useEffect(()=>{
        todoList(header).then(res=>{
            console.log(res.data);
            setTodos(res.data)
        }).catch(err=>{
            console.log(err);
        })
    },[])

    console.log(todos);


    const dataDelete=(id)=>{
        todoDelete(id,header).then(res=>{
            console.log(res.data);
            toast("Todo deleted")
        }).catch(err=>{
            console.log(err);
            
        })
    }


  return (
    <>
    <Row className='mt-5 mx-5'>
        <Col sm={2}>
            <TodoCreate/>
        </Col>
        <Col sm={10}>

            <table className='table table-bordered table-striped table-hover'>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Content</th>
                        <th>Created Date</th>
                        <th>Due date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        todos.length >0 ?
                            todos.map((todo)=>(
                                <tr>
                                    <td>{todo.title}</td>
                                    <td>{todo.content}</td>
                                    <td>{todo.added_date}</td>
                                    <td>{todo.due_date}</td>
                                    <td>{todo.status}</td>
                                    <td>
                                        <TodoUpdate id={todo.id}/>
                                        <button className='btn btn-danger ms-2' onClick={()=>{dataDelete(todo.id)}}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        
                        : <h4>No Todos yet</h4>
                    }
                </tbody>
            </table>

        </Col>
    </Row>
    </>
  )
}

export default Home