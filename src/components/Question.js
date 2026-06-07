import React from "react";

const Question = ({ questionNumber, question, options, selectedAnswer, onSelectAnswer }) => {
  return (
    <div>
      <h5 className="fw-bold">Question {questionNumber}</h5>
      <p className="fw-bold">{question}</p>
      <ul className="list-group">
        {options.map((option, index) => (
          <li
            key={index}
            className={`list-group-item list-group-item-action ${selectedAnswer === option ? "active" : ""}`}
            onClick={() => onSelectAnswer(option)}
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