import { useState } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Перше завдання", done: false },
    { id: 2, title: "Друге завдання", done: true },
  ]);

  return (
    <div>
      <h1>Трекер завдань</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}