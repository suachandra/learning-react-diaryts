import { useEffect, useState } from "react";
import "./MainView.css";

interface MainViewProps {
  setView: (view: "main" | "history") => void;
}

const diaryData = JSON.parse(window.localStorage.getItem("diary") || "{}");

function MainView({ setView }: MainViewProps) {
  const now = new Date();
  const date = now.getDate();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const today = `${year}년 ${month}월 ${date}일`;

  const [questions, setQuestions] = useState<{ [key:string]: string }[]>([]);
  const [input, setInput] = useState(diaryData[today] || "");

  useEffect(() => {
    // 데이터 fetching
    // state로 데이터 저장
    fetch("/questions.json")
      .then((response) => response.json())
      .then((data) => {
        setQuestions(data);
      });
  }, []);

  if (questions.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="header">
        <div>{today}</div>
        <div>
          <button
            className="history-btn"
            onClick={() => {
              // HistoryView 화면으로 전환
              setView("main");
            }}>
            기록 보기
          </button>
        </div>
      </div>
      <div className="question">{questions[date]}</div>
      <div className="content">
        <textarea
          value={input}
            onChange={(e) => {
              const value = e.target.value;
              setInput(value);
              window.localStorage.setItem("diary", JSON.stringify({ [today]: value }));
            }}
        />
      </div>
    </>
  );
}

export default MainView;
