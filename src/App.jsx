import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdAutoDelete } from "react-icons/md";

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
  let todoString = localStorage.getItem("todos")
  if (todoString) {
    let todos = JSON.parse(todoString)
    setTodos(todos)
  }
}, [])
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos))
}, [todos])
  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
   
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    console.log(todos);
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id)

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;

    setTodos(newTodos)
  }

  return (
    <>
      <Navbar />

      <div className="mx-2 sm:mx-auto sm:max-w-[90%] md:max-w-[70%] lg:max-w-[50%] p-4 bg-violet-300 min-h-[80vh] rounded-xl">

        <h1 className='font-bold text-center text-xl'>
          iTask - manage your Todos at one place
        </h1>

        <div className="flex flex-col gap-4 my-5">
          <h2 className='text-lg font-bold'>Add Todo</h2>

          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className='w-full rounded-full p-5 py-1'
          />

          <button
            onClick={handleAdd}
            disabled={todo.length < 3}
            className='bg-violet-800 hover:bg-violet-950 disabled:bg-violet-700 p-2 py-1 text-sm font-bold text-white rounded-md'>
            Add Task
          </button>
        </div>

        <input
          onChange={toggleFinished}
          type="checkbox"
          checked={showFinished}
        />
        <label className='mx-2' htmlFor="show">show Finished</label>
        <div className='h-[1px] bg-black opacity-15 w-3/4 mx-auto my-5'></div>

        <h2 className='text-lg font-bold'>Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <>No Todos</>}

          {todos.map(item => {
            return (showFinished || !item.isCompleted) && (
              <div key={item.id} className="todo flex flex-col sm:flex-row w-full my-3 justify-between items-start sm:items-center gap-3">

                <div className='flex gap-5'>
                  <input
                    name={item.id}
                    onChange={handleCheckbox}
                    type="checkbox"
                    checked={item.isCompleted}
                  />

                  <div className={item.isCompleted ? "line-through" : ""}>
                    {item.todo}
                  </div>
                </div>

                <div className="buttons flex gap-2 self-end sm:self-auto">
                  <button
                    onClick={(e) => { handleEdit(e, item.id) }}
                    className='bg-violet-800 hover:bg-violet-950 p-3 py-2 text-sm font-bold text-white rounded-md mx-2'>
                    <FaEdit />
                  </button>

                  <button
                    onClick={(e) => { handleDelete(e, item.id) }}
                    className='bg-violet-800 hover:bg-violet-950 p-3 py-2 text-sm font-bold text-white rounded-md mx-2'>
                    <MdAutoDelete />
                  </button>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </>
  )
}

export default App