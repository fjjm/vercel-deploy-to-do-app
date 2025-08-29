import { useState, useEffect } from "react";
import "./TasksComponent.css";
import { ImCheckboxChecked } from "react-icons/im";
import { FaSquarePlus } from "react-icons/fa6";
import { FaRegTrashAlt } from "react-icons/fa";

interface Task {
  id: number;
  text: string;
  createdAt: string;
  completed: boolean;
}

export function TasksComponent() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState("");

  //Cargar tareas desde localStorage cuando se monta el componente
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  // Guardar en localStorage cada vez que cambian las tareas
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //Agregar nueva tarea
  const addTask = () => {
    const text = newTask.trim();
    if (!text) return;

    const now = new Date();
    const formattedDate = now.toLocaleString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const task: Task = {
      id: Date.now(),
      text,
      createdAt: formattedDate,
      completed: false,
    };

    setTasks((prev) => [...prev, task]);
    setNewTask("");
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <>
      <div className="task-container">
        <div className="heading-container">
          <ImCheckboxChecked className="icon-task" />
          <p>Tareas</p>
        </div>

        <div className="input-container">
          <input
            type="text"
            placeholder="Agrega una nueva tarea"
            className="input-task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          ></input>
          <FaSquarePlus
            className="icon-task plus"
            onClick={addTask}
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
        </div>

        <div className="text-container">
          {tasks.length === 0 ? (
            <p>No hay tareas pendientes</p>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.completed ? "completed" : ""}`}
              >
                <input
                  className="checkbox"
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <div className="task-text">
                  <p className={task.completed ? "completed" : ""}>
                    {task.text}
                  </p>
                  <span className="task-date">{task.createdAt}</span>
                </div>
                <FaRegTrashAlt
                  className=" delete"
                  onClick={() => deleteTask(task.id)}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
