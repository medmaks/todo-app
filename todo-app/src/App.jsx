import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const tasks = [
    "Вивчити React",
    "Зробити практичну",
    "Завантажити на GitHub",
  ];

  return (
    <div className="app">
      <h1>Мій список задач</h1>
      <TodoList tasks={tasks} />
    </div>
  );
}

export default App;