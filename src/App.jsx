import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeLight, setActiveLight] = useState("red");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // Agar to'xtatish bosilgan bo'lsa, taymer ishlamaydi
    if (isPaused) return;

    const durations = {
      red: 3000, // Qizil 3 sekund
      yellow: 1500, // Sariq 1.5 sekund
      green: 3000, // Yashil 3 sekund
    };

    const timer = setTimeout(() => {
      if (activeLight === "red") setActiveLight("yellow");
      else if (activeLight === "yellow") setActiveLight("green");
      else if (activeLight === "green") setActiveLight("red");
    }, durations[activeLight]);

    // Tozalash funksiyasi (xotira bilan bog'liq muammolarni oldini oladi)
    return () => clearTimeout(timer);
  }, [activeLight, isPaused]);

  // "Keyingi" tugmasi uchun funksiya
  const handleNext = () => {
    if (activeLight === "red") setActiveLight("yellow");
    else if (activeLight === "yellow") setActiveLight("green");
    else if (activeLight === "green") setActiveLight("red");
  };

  return (
    <div className="wrapper">
      <div className="traffic-box">
        {/* Chiroqlar */}
        <div
          className={`circle red ${activeLight === "red" ? "active" : ""}`}
        ></div>
        <div
          className={`circle yellow ${activeLight === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`circle green ${activeLight === "green" ? "active" : ""}`}
        ></div>
      </div>

      {/* Boshqaruv tugmalari */}
      <div className="btn-group">
        <button className="custom-btn" onClick={() => setIsPaused(!isPaused)}>
          {isPaused ? "▶ Davom ettirish" : "⏸ To'xtatish"}
        </button>

        <button className="custom-btn" onClick={handleNext}>
          ⏭ Keyingi
        </button>
      </div>
    </div>
  );
}

export default App;
