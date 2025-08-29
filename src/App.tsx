import "./App.css";
import { ImCheckboxChecked } from "react-icons/im";
import { FaClock } from "react-icons/fa6";
import { useState } from "react";
import { TasksComponent } from "./TasksComponent/TasksComponent";
import { TimerComponent } from "./TimerComponent/TimerComponent";
import { Footer } from "./Footer/Footer";

function App() {
  const [selected, setSelected] = useState<"tasks" | "timer">("tasks");

  return (
    <>
      <div className="intro-component">
        <h1 className="main-heading">To do App & Pomodoro Timer</h1>
        <p>
          Un espacio donde podrás anotar tus tareas pendientes y mejorar tu
          productividad.
        </p>
        <div className="box-btns">
          <button
            className={`btn-app ${selected === "tasks" ? "active" : ""}`}
            onClick={() => setSelected("tasks")}
          >
            <ImCheckboxChecked className="icon" />
            <p>Tareas</p>
          </button>
          <button
            className={`btn-app ${selected === "timer" ? "active" : ""}`}
            onClick={() => setSelected("timer")}
          >
            <FaClock className="icon" />
            <p>Timer</p>
          </button>
        </div>
      </div>
      {/* {<TasksComponent />} */}
      {selected === "tasks" && <TasksComponent />}
      {selected === "timer" && <TimerComponent />}
      <Footer />
    </>
  );
}

export default App;
