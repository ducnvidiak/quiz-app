import React from "react";
import { useQuizContext } from "../contexts/QuizContext";

const Question = ({ questionNumber, question, options }) => {
  const { selectedAnswer, setSelectedAnswer } = useQuizContext();

  return (
    <div>
      <h5 className="fw-bold">Question {questionNumber}</h5>
      <p className="fw-bold">{question}</p>
      <ul className="list-group">
        {options.map((option, index) => (
          <li
            key={index}
            className={`list-group-item list-group-item-action ${selectedAnswer === option ? "active" : ""}`}
            onClick={() => setSelectedAnswer(option)}
            style={{ cursor: "pointer" }}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Question;