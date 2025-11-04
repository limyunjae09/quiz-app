import React, { useState } from "react";
import Quiz from "./Quiz";
import Result from "./Result";
import SummaryPage from "./SummaryPage";
import ExplanationPage from "./ExplanationPage";

function App() {
  const [nickname, setNickname] = useState("");
  const [nicknameSaved, setNicknameSaved] = useState("");
  const [view, setView] = useState("main"); // main, quiz, result, summary, explanation
  const [quizResult, setQuizResult] = useState(null);

  // 시작 화면: 닉네임 입력
  if (!nicknameSaved) {
    return (
      <div style={{margin: 40}}>
        <h2>퀴즈 앱</h2>
        <input
          placeholder="닉네임을 입력하세요"
          value={nickname}
          onChange={e => setNickname(e.target.value)}
        />
        <button
          disabled={!nickname}
          onClick={() => {
            setNicknameSaved(nickname);
            setView("main");
          }}
        >시작</button>
      </div>
    );
  }

  // 메인/라우팅
  return (
    <div style={{margin: 40}}>
      <nav>
        <button onClick={() => setView("main")}>메인으로</button>
        <button onClick={() => setView("summary")}>결과 요약 보기</button>
      </nav>
      {view === "main" && (
        <div>
          <h3>{nicknameSaved}님, 환영합니다!</h3>
          <button onClick={() => setView("quiz")}>퀴즈 풀기</button>
        </div>
      )}

      {view === "quiz" && (
        <Quiz
          onSubmit={result => {
            setQuizResult(result);
            saveQuizResult(nicknameSaved, result);
            setView("result");
          }}
        />
      )}

      {view === "result" && quizResult && (
        <div>
          <Result nickname={nicknameSaved} result={quizResult} />
          <button onClick={() => setView("explanation")}>해설 및 정답 보기</button>
        </div>
      )}

      {view === "explanation" && (
        <ExplanationPage result={quizResult} onBack={() => setView("main")}/>
      )}

      {view === "summary" && <SummaryPage />}
    </div>
  );
}

// 결과를 localStorage에 저장
function saveQuizResult(nickname, resultObj) {
  let allResults = JSON.parse(localStorage.getItem("quizResults") || "[]");
  allResults.push({
    nickname,
    ...resultObj,
    date: new Date().toISOString()
  });
  localStorage.setItem("quizResults", JSON.stringify(allResults));
}

export default App;