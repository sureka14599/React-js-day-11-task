import React from "react";
import Task1 from "./components/Task1";
import Task2 from "./components/Task2";
import Task3 from "./components/Task3";
import Task4 from "./components/Task4";
import Task5 from "./components/Task5";
import Task6 from "./components/Task6";
import Task7 from "./components/Task7";
import Task8 from "./components/Task8";
import Task9 from "./components/Task9";
import Task10 from "./components/Task10";
import Task11 from "./components/Task11";
import Task12 from "./components/Task12";
import Task13 from "./components/Task13";

function App() {
  return (
    <div className="app-container">
      <div className="section">
        <h2>Task 1: useState vs useEffect Explanation</h2>
        <Task1 />
      </div>

      <div className="section">
        <h2>Task 2: Counter with useState & useEffect</h2>
        <Task2 />
      </div>

      <div className="section">
        <h2>Task 3: Input Field with useState & useEffect</h2>
        <Task3 />
      </div>

      <div className="section">
        <h2>Task 4: useEffect with Empty Dependency Array</h2>
        <Task4 />
      </div>

      <div className="section">
        <h2>Task 5: useEffect with Dependency Array (Title)</h2>
        <Task5 />
      </div>

      <div className="section">
        <h2>Task 6: API Fetching with useEffect (Console)</h2>
        <Task6 />
      </div>

      <div className="section">
        <h2>Task 7: Data Fetch with useState & useEffect</h2>
        <Task7 />
      </div>

      <div className="section">
        <h2>Task 8: Conditional Data Fetching (Button)</h2>
        <Task8 />
      </div>

      <div className="section">
        <h2>Task 9: Timer with Cleanup Function</h2>
        <Task9 />
      </div>

      <div className="section">
        <h2>Task 10: Toggle Visibility with useState</h2>
        <Task10 />
      </div>

      <div className="section">
        <h2>Task 11: Search Filter with useEffect</h2>
        <Task11 />
      </div>

      <div className="section">
        <h2>Task 12: Fetch Data on Button Click</h2>
        <Task12 />
      </div>

      <div className="section">
        <h2>Task 13: Loading State with API Fetch</h2>
        <Task13 />
      </div>
    </div>
  );
}

export default App;
