import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [todolist, setTodolist] = useState([])
  const saveToDoList = (event) => {
    const todoName = event.target.todoName.value;
    if (!todolist.includes(todoName)) {
      const finalTodo = [...todolist, todoName]
      setTodolist(finalTodo)
    } else {
      alert("Already Added")
    }
    event.preventDefault();
  }
  const list = todolist.map((value, index) => {
    return (
      <TodolistItem value={value} key={index} indexNumber={index}
        todolist={todolist}
        setTodolist={setTodolist}
      />
    )
  })
  return (
    <>
      <div className='heading'><h1 >To Do list</h1></div>
      <div>
        <form onSubmit={saveToDoList}>
          <input type="text" name='todoName' placeholder='List Your Day!' />
          <button className='addBtn'>Add</button>
        </form>
        <div className="outerDiv">
          <ul>

            {list}

          </ul>
        </div>
      </div>

    </>
  )
}

export default App
function TodolistItem({ value, indexNumber, todolist, setTodolist }) {
  const [status, setStatus] = useState(false)
  let deleteRow = () => {
    let finalData = todolist.filter((v, i) => i != indexNumber)
    setTodolist(finalData)
  }
  let checkStatus = () => {
    setStatus(!status)
  }
  return (

    <li className={(status) ? 'completeTodo' : ''} onClick={checkStatus}> {indexNumber + 1} {value} <span onClick={deleteRow}>&times;</span></li>

  )

}