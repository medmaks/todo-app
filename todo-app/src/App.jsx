import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  // ДОДАТИ задачу
  const addTask = () => {
    if (input.trim() === '') return;

    setTasks([...tasks, input]);
    setInput('');
  };

  // ВИДАЛИТИ задачу
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>TODO List</h1>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Введи задачу"
      />

      <button onClick={addTask}>Додати</button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => deleteTask(index)}>
              Видалити
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;