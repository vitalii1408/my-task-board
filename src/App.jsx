import { useState } from 'react'

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Перше завдання', done: false },
    { id: 2, title: 'Друге завдання', done: true },
  ])
  const [title, setTitle] = useState('')

  function addTask(e) {
    e.preventDefault()
    const text = title.trim()
    if (!text) return
    setTasks([...tasks, { id: Date.now(), title: text, done: false }])
    setTitle('')
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  } 
  
  return (
    <div>
      <h1>Трекер завдань</h1>
      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Нове завдання"
        />
        <button type="submit">Додати</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span
              style={{ textDecoration: task.done ? 'line-through' : 'none' }}
            >
              {task.title}
            </span>
            <button
              type="button"
              onClick={() => deleteTask(task.id)}
            >Видалити
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
