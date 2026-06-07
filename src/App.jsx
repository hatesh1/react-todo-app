import React, { useState } from 'react'
import moment from "moment"
import Swal from 'sweetalert2'
import { FiPlus, FiEdit2, FiTrash2, FiCheckCircle } from 'react-icons/fi'
import "./App.scss"

const App = () => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [todos, setTodos] = useState([])


  const createTodo = (e) => {
    e.preventDefault()

    if (!title || !description) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Title and description are required!',
        confirmButtonColor: '#FF5722',
        background: '#1e1e2f',
        color: '#fff',
      })
      return
    }

    const newTodo = {
      title: title,
      description: description,
      createdAt: new Date().getTime()
    }

    setTodos([newTodo, ...todos])
    e.target.reset()

    setTitle("");
    setDescription("")

    Swal.fire({
      icon: 'success',
      title: 'Added!',
      text: 'Your todo has been created.',
      showConfirmButton: false,
      timer: 1500,
      background: '#1e1e2f',
      color: '#fff',
    })

  }


  const deleteTodo = (time) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#FF5722',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete it!',
      background: '#1e1e2f',
      color: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        const filteredTodos = todos.filter((todo) => {
          return todo.createdAt !== time
        })
        setTodos(filteredTodos)
        Swal.fire({
          title: 'Deleted!',
          text: 'Your todo has been deleted.',
          icon: 'success',
          showConfirmButton: false,
          timer: 1500,
          background: '#1e1e2f',
          color: '#fff',
        })
      }
    })
  }

  const editTodo = (time) => {
    const oldTodo = todos.find((todo) => {
      return todo.createdAt === time
    })

    Swal.fire({
      title: 'Edit Todo',
      html: `
        <input id="swal-input1" class="swal2-input" placeholder="Title" value="${oldTodo.title}">
        <textarea id="swal-input2" class="swal2-textarea" placeholder="Description">${oldTodo.description}</textarea>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Update',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#FF5722',
      cancelButtonColor: '#6c757d',
      background: '#1e1e2f',
      color: '#fff',
      preConfirm: () => {
        const updatedTitle = document.getElementById('swal-input1').value
        const updatedDesc = document.getElementById('swal-input2').value

        if (!updatedTitle || !updatedDesc) {
          Swal.showValidationMessage('Title and description are required')
          return false
        }

        return { title: updatedTitle, description: updatedDesc }
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        const { title: updatedTitle, description: updatedDesc } = result.value

        const updatedTodos = todos.map((todo) => {
          return todo.createdAt === time ?
            {
              ...todo,
              title: updatedTitle,
              description: updatedDesc,
            }
            : todo
        })
        setTodos(updatedTodos);

        Swal.fire({
          title: 'Updated!',
          text: 'Your todo has been updated.',
          icon: 'success',
          showConfirmButton: false,
          timer: 1500,
          background: '#1e1e2f',
          color: '#fff',
        })
      }
    })
  }

  return (
    <div className="main">
      <div className="header">
        <h1>Todo App Reactjs</h1>
        <p className="subtitle">Organize your tasks efficiently</p>
      </div>

      <form onSubmit={createTodo}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Enter title"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            required
          />
        </div>

        <div className="form-group">
          <textarea
            placeholder="Enter description..."
            required
            onChange={(e) => setDescription(e.target.value)}
            value={description}
          ></textarea>
        </div>

        <button type="submit" className="submit-btn">
          <FiPlus /> Add Task
        </button>
      </form>

      <div className="result">
        {todos.length === 0 ? (
          <div className="empty-state">
            <FiCheckCircle size={64} />
            <p>No tasks yet. Create your first todo!</p>
          </div>
        ) : (
          todos.map((singleTodo, index) => {
            return (
              <div key={index} className="post">
                <div className="post-header">
                  <h2>{singleTodo.title}</h2>
                  <span className="time-badge">{moment(singleTodo.createdAt).fromNow()}</span>
                </div>
                <p className="post-description">{singleTodo.description}</p>
                <div className="buttonContainer">
                  <button onClick={() => editTodo(singleTodo.createdAt)} className="edit-btn">
                    <FiEdit2 /> Edit
                  </button>
                  <button onClick={() => deleteTodo(singleTodo.createdAt)} className="delete-btn">
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

    </div>
  )
}

export default App