import { useState } from 'react'
import AddTodo from './components/AddTodo'
import ListTodos from './components/ListTodos'

function App() {

  return (
    <div className="app">
      <h1 className="app-title">Todo App</h1>
      <AddTodo />
      <ListTodos />
    </div>
  )
}

export default App