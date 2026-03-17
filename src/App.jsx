import React, { useState } from "react";
import TaskList from "./TaskList";
import CompletedHistory from "./CompletedHistory.jsx";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all"); // all | pending | completed

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Filtrado dinámico
  const filteredTasks =
    filter === "pending"
      ? tasks.filter((t) => !t.completed)
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks;

  // Contadores
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const visibleTasks = filteredTasks.length;

  return (
    <div className="app-container">
      <h1>Lista de Tareas</h1>

      <div className="input-container">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Escribe una tarea..."
        />
        <button onClick={addTask}>Agregar</button>
      </div>

      {/* Botones de filtro */}
      <div className="filter-container">
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("pending")}>Pendientes</button>
        <button onClick={() => setFilter("completed")}>Completadas</button>
      </div>

      {/* Contadores */}
      <div className="stats">
        <p>Visibles: {visibleTasks}</p>
        <p>Pendientes: {pendingTasks}</p>
        <p>Total: {totalTasks}</p>
      </div>

      {/* Lista principal */}
      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />

      {/* Historial de completadas */}
      <CompletedHistory tasks={tasks} />
    </div>
  );
}

export default App;


