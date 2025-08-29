import { useState, useEffect, useRef } from "react";
import "./TimerComponent.css";

export const TimerComponent = () => {
  const FOCUS_TIME = 25 * 60; // 25 min en segundos
  const BREAK_TIME = 5 * 60; // 5 min en segundos

  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState<"focus" | "break">("focus");
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const intervalRef = useRef<number | null>(null);

  // Función para iniciar o detener el timer
  const startTimer = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSessionType("focus");
    setTimeLeft(FOCUS_TIME);
    setSessionsCompleted(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  // useEffect para el temporizador
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  // useEffect para manejar transición de focus <-> break
  useEffect(() => {
    if (timeLeft < 0) return;

    if (timeLeft === 0) {
      if (sessionType === "focus") {
        // pasa a break
        setSessionType("break");
        setTimeLeft(BREAK_TIME);
      } else if (sessionType === "break") {
        // sesión completada
        setSessionsCompleted((prev) => prev + 1);
        setSessionType("focus");
        setTimeLeft(FOCUS_TIME);
      }
    }
  }, [timeLeft, sessionType]);

  // Formatear tiempo mm:ss
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <div className="timer-container">
        <p className="pomo-title">Pomodoro timer</p>
        <div className="app-time-container">
          <span className="time">{formatTime(timeLeft)}</span>
          <span className="focus-container">
            {sessionType === "focus" ? "Focus time" : "Break time"}
          </span>
          <span className="sessions-completed">
            Sesiones completadas: {sessionsCompleted}
          </span>
          <div className="control-btns">
            <button className="start" onClick={startTimer}>
              Iniciar
            </button>
            <button className="restart" onClick={resetTimer}>
              Reiniciar
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
