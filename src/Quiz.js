import React, { useState } from "react";

const QUESTIONS = [
  {
    q: "도파민이 주로 분비되는 상황으로 가장 알맞은 것은?",
    a: [
      "배가 고플 때", 
      "기분이 즐겁거나 보상을 기대할 때", 
      "체온이 떨어질 때", 
      "스트레스를 받을 때"
    ],
    answer: 1,
    explanation: "도파민은 보상과 기대, 즐거움과 관련된 신경전달물질이다."
  },
  {
    q: "도파민이 과도하게 분비될 때 나타날 수 있는 문제로 옳지 않은 것은?",
    a: [
      "중독 행동",
      "조현병 증상",
      "충동적 행동 증가",
      "근육 경직과 떨림 감소"
    ],
    answer: 3,
    explanation: "도파민 과다 → 정신증, 충동성, 중독 / 근육 경직·떨림은 도파민 부족일 때 나타난다."
  },
  {
    q: "도파민이 부족할 때 나타날 수 있는 증상으로 가장 적절한 것은?",
    a: [
      "과도한 흥분",
      "파킨슨병",
      "의사 결정 능력 증가",
      "기억력 향상"
    ],
    answer: 1,
    explanation: "도파민 부족은 파킨슨병, 무기력, 우울을 유발한다."
  },
  {
    q: "새로운 기억의 저장과 장기 기억 전환을 담당하는 뇌 부위는?",
    a: [
      "소뇌",
      "해마",
      "시상",
      "연수"
    ],
    answer: 1,
    explanation: "해마는 기억 형성의 핵심 기관이다."
  },
  {
    q: "신체의 균형과 정교한 운동 조절을 담당하는 뇌 부위는?",
    a: [
      "대뇌피질",
      "해마",
      "소뇌",
      "편도체"
    ],
    answer: 2,
    explanation: "소뇌는 균형·협응·정밀한 움직임을 조절한다."
  },
  {
    q: "공포, 불안, 분노 등 감정 반응과 깊은 관련이 있는 뇌 구조는?",
    a: [
      "시상",
      "편도체",
      "연수",
      "소뇌"
    ],
    answer: 1,
    explanation: "편도체는 감정 조절과 위험 반응의 중심 역할을 한다."
  },
  {
    q: "도파민을 건강하게 유지하는 방법으로 적절하지 않은 것은?",
    a: [
      "규칙적인 운동",
      "충분한 수면",
      "단기 목표 세우기",
      "과도한 게임과 SNS 사용"
    ],
    answer: 3,
    explanation: "과도한 자극은 일시적 쾌감을 주지만 도파민 고갈을 유발한다."
  },
  {
    q: "수면 부족이 뇌에 미치는 영향으로 옳은 것은?",
    a: [
      "감정 조절 능력 향상",
      "기억력 저하",
      "학습 능력 증가",
      "스트레스 감소"
    ],
    answer: 1,
    explanation: "수면 부족은 해마 기능 저하 → 기억·집중력 감소, 감정 조절 악화."
  },
  {
    q: "뇌 건강을 유지하는 습관으로 가장 적절한 것은?",
    a: [
      "패스트푸드 섭취 증가",
      "운동을 거의 하지 않음",
      "충분한 수면과 균형 잡힌 식단",
      "사회적 관계를 피함"
    ],
    answer: 2,
    explanation: "균형 잡힌 식사, 운동, 수면, 스트레스 관리, 사람과의 교류가 뇌 건강을 돕는다."
  }
];

export default function Quiz({ onSubmit }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(-1);
  const [answers, setAnswers] = useState([]);

  const current = QUESTIONS[step];

  const handleNext = () => {
    const isCorrect = selected === current.answer;
    if (isCorrect) setScore(score + 1);
    setAnswers([...answers, { 
      selected, 
      ...current 
    }]);
    if (step + 1 === QUESTIONS.length) {
      onSubmit({
        score: isCorrect ? score + 1 : score,
        total: QUESTIONS.length,
        answers: [...answers, { selected, ...current }]
      });
    } else {
      setStep(step + 1);
      setSelected(-1);
    }
  };

  return (
    <div>
      <h2>퀴즈 문제 {step + 1} / {QUESTIONS.length}</h2>
      <div style={{marginBottom: 20}}>{current.q}</div>
      {current.a.map((opt, i) =>
        <div key={i}>
          <label>
            <input 
              type="radio"
              checked={selected === i}
              onChange={() => setSelected(i)}
            />
            {String.fromCharCode(65 + i)}. {opt}
          </label>
        </div>
      )}
      <button
        disabled={selected === -1}
        onClick={handleNext}
      >
        {step + 1 === QUESTIONS.length ? "결과보기" : "다음"}
      </button>
    </div>
  );
}