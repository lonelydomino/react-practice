import { useState } from 'react'

import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const handleSubmit = () => {
    setTodos(todos => [...todos, input]) 
  }
  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index))

  return (
    <>

      <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder='Enter your todo'></textarea>
    
      <button onClick={handleSubmit}> Submit</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo} <button onClick={() => handleDelete(index)}>Delete</button></li>
        ))}
      </ul>
    </>
  )
}

export default App
