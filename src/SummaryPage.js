import React, { useEffect, useState } from "react";

export default function SummaryPage() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('quizResults') || "[]");
    // 최신순 정렬
    data.sort((a, b) => new Date(b.date) - new Date(a.date));
    setResults(data);
  }, []);

  return (
    <div>
      <h2>전체 퀴즈 결과 요약</h2>
      <table border="1" cellPadding={6}>
        <thead>
          <tr>
            <th>닉네임</th>
            <th>점수</th>
            <th>날짜</th>
            <th>상세 결과</th>
          </tr>
        </thead>
        <tbody>
          {results.length === 0 ? (
            <tr><td colSpan={4}>저장된 결과가 없습니다.</td></tr>
          ) : (
            results.map((r, i) => (
              <tr key={i}>
                <td>{r.nickname}</td>
                <td>{r.score} / {r.total}</td>
                <td>{new Date(r.date).toLocaleString()}</td>
                <td>{r.detail}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}