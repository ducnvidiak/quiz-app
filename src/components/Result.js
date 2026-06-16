import React from "react";

const Result = ({ score, total, onRestart }) => {
  return (
    <div className="text-center mt-5">
      <h1 className="fw-bold">Quiz Ended</h1>
      <h2 className="fw-bold mt-3">Your Score: {score} / {total}</h2>
      <button className="btn btn-primary mt-4" onClick={onRestart}>
        Play Again
      </button>
    </div>
  );
};

export default Result;