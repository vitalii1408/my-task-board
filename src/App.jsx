import { useState } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Перше завдання", done: false },
    { id: 2, title: "Друге завдання", done: true },
  ]);
  const [title, setTitle] = useState("");

  function addTask(e) {
    e.preventDefault();
    const text = title.trim();
    if (!text) return;
    setTasks([...tasks, { id: Date.now(), title: text, done: false }]);
    setTitle("");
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
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}