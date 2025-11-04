import React from "react";

export default function Result({ nickname, result }) {
  return (
    <div>
      <h2>퀴즈 결과</h2>
      <p>
        <b>{nickname}</b>님, 점수는 <b>{result.score} / {result.total}</b> 입니다.<br/>
        {result.detail}
      </p>
    </div>
  );
}