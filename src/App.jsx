import { useState } from 'react'
import './App.css'

/*
create header
list todos via map
add check/delete functionality
add input bar above
add add functionality
add filter 
add localStorage functionality
add counter
add weather widget
*/
const sampleTodos = [{id: 0, done: true, task: 'run'}, {id: 1, done: false, task: 'sleep'}]

function App() {

  const [ todos, setTodos ] = useState(sampleTodos);
  const [ currTodo, setCurrTodos ] = useState("");
  const [ nextId, setNextId ] = useState(2);
  //REMEMBER CHANGE nextID to 0 once sampleTodos deleted

  const handleOnChangeInput = (e) => {
    console.log(e.target.value);
    setCurrTodos(e.target.value);
  }
  const handleAddTodo = () => {
    console.log(currTodo);
    const newTodo = {
      id: nextId,
      done: false,
      task: currTodo
    }
    setTodos([...todos, newTodo ])
    setNextId(newTodo.id+=1);
  }

  const handleFilterTodos= () => {

  }

  const handleDeleteTodo = (currTodo) => {
    console.log(currTodo)
    setTodos(prev => 
      prev.filter(todo => todo.id !== currTodo.id )
    )
  }

  return (
    <>
      <header>
        Todo 2.0
      </header>
      <div>
        <input 
          type="text" 
          defaultValue="Type todos here..."
          onChange={handleOnChangeInput}>
        </input>
        <button 
          type="button"
          onClick={handleAddTodo}>Add
        </button>
        <select>
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
      </div>
      <ul>
        {todos.map(todo => (
          <li 
            key={todo.id}>
            <input type="checkbox"></input> 
            {todo.task}
            <button 
              type="button"
              onClick={() => handleDeleteTodo(todo)}>Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
