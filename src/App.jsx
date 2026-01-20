import React, { useState ,useEffect} from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  const handleClick = (e) => {
    if(value=="Error") setValue("");
    setValue(value + e.target.innerText);
  };

  const clear = () => {
    setValue("");
  };

  const calculate = () => {
    try {
      setValue(eval(value).toString());
    } catch {
      setValue("Error");
    }
  };
  // 🔑 KEYBOARD SUPPORT
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;

      // Numbers & operators
      if (
        (key >= "0" && key <= "9") ||
        ["+", "-", "*", "/", "."].includes(key)
      ) {
        setValue((prev) => prev + key);
      }

      // Enter → =
      if (key === "Enter") {
        e.preventDefault();
        calculate();
      }

      // Backspace → delete
      if (key === "Backspace") {
        backspace();
      }

      // Esc → clear
      if (key === "Escape") {
        clear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // cleanup
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [value]);

  return (
    <div className="calculator">
      <h1>Calculater</h1>
      <input type="text" value={value} readOnly />

      <div className="buttons">
        <button onClick={clear}>C</button>
        <button onClick={handleClick}>/</button>
        <button onClick={handleClick}>*</button>
        <button onClick={handleClick}>-</button>

        <button onClick={handleClick}>7</button>
        <button onClick={handleClick}>8</button>
        <button onClick={handleClick}>9</button>
        <button onClick={handleClick}>+</button>

        <button onClick={handleClick}>4</button>
        <button onClick={handleClick}>5</button>
        <button onClick={handleClick}>6</button>
        <button onClick={calculate}>=</button>

        <button onClick={handleClick}>1</button>
        <button onClick={handleClick}>2</button>
        <button onClick={handleClick}>3</button>
        <button onClick={handleClick}>0</button>
      </div>
    </div>
  );
}

export default App;
