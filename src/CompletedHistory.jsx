import React from "react";

function CompletedHistory({ tasks }) {
  const completedTasks = tasks
    .filter((t) => t.completed)
    .sort((a, b) => b.id - a.id);

  return (
    <div className="completed-history">
      <h2>Historial de Completadas</h2>
      {completedTasks.length === 0 ? (
        <p>No hay tareas completadas aún.</p>
      ) : (
        <ul>
          {completedTasks.map((task) => (
            <li key={task.id}>{task.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CompletedHistory;
