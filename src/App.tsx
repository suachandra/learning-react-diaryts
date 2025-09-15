import "./App.css";
import MainView from "./components/MainView";
import HistoryView from "./components/HistoryView";
import { useState } from "react";

function App() {
  const [view, setView] = useState<"main" | "history">("main");

  return (
    <div className="container">
      {view === "main" ? 
        <MainView 
          setView={() => {
            // HistoryVuew 화면으로 전환
            setView("history")
          }}
        /> : <HistoryView />}
      {/* <HistoryView setView={setView} /> */}
    </div>
  );
}

export default App;
