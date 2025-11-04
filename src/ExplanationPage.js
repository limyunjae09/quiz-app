import React from "react";

export default function ExplanationPage({ result, onBack }) {
  if (!result || !result.answers) return null;
  return (
    <div style={{margin: 40, maxWidth: 600}}>
      <h2>정답 및 해설</h2>
      {result.answers.map((q, idx) => (
        <div key={idx} style={{marginBottom: 20, border: '1px solid #ccc', padding: 14, borderRadius: 8}}>
          <div>
            <b>Q{idx+1}.</b> {q.q}
          </div>
          <ul>
            {q.a.map((opt, j) => (
              <li key={j}
                  style={{
                    fontWeight: (j === q.answer) ? 'bold' : (j === q.selected ? 'bold' : 'normal'),
                    color:
                      j === q.answer ? 'green' :
                      (q.selected === j ? 'red' : 'inherit')
                  }}>
                {String.fromCharCode(65 + j)}. {opt}
                {j === q.answer && " (정답)"}
                {q.selected === j && j !== q.answer && " (내 답)"}
              </li>
            ))}
          </ul>
          <div style={{fontSize: "14px", marginTop: 5, background: "#f2f2f2", borderRadius: 3, padding: 6}}>
            <b>해설:</b> {q.explanation}
          </div>
        </div>
      ))}
      <button onClick={onBack}>메인으로 돌아가기</button>
    </div>
  );
}