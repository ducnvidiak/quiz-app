import { useState } from "react";
import Question from "./Question";
import Result from "./Result";

const questions = [
    {
        id: 1,
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        answer: "Paris"
    },
    {
        id: 2,
        question: "What is the largest planet in our solar system?",
        options: ["Jupiter", "Saturn", "Mars", "Earth"],
        answer: "Jupiter"
    },
];

const QuizApp = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState(null);
 
  const handleSelectAnswer = (option) => {
    if (feedback) return;
    setSelectedAnswer(option);
  };
 
  const handleSubmit = () => {
    if (!selectedAnswer) return;
    const isCorrect = selectedAnswer === questions[currentQuestion].answer;
    setFeedback(isCorrect ? "correct" : "wrong");
    if (isCorrect) setScore((prev) => prev + 1);
  };
 
  const handleNext = () => {
    const nextIndex = currentQuestion + 1;
    if (nextIndex < questions.length) {
      setCurrentQuestion(nextIndex);
      setSelectedAnswer(null);
      setFeedback(null);
    } else {
      setIsFinished(true);
    }
  };
 
  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
    setFeedback(null);
  };
 
  if (isFinished) {
    return <Result score={score} onRestart={handleRestart} />;
  }
 
  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <Question
        questionNumber={currentQuestion + 1}
        question={questions[currentQuestion].question}
        options={questions[currentQuestion].options}
        selectedAnswer={selectedAnswer}
        onSelectAnswer={handleSelectAnswer}
      />
 
      {feedback && (
        <div className={`alert mt-3 ${feedback === "correct" ? "alert-success" : "alert-danger"}`}>
          {feedback === "correct"
            ? "✅ Correct!"
            : `❌ Wrong! Correct answer: ${questions[currentQuestion].answer}`}
        </div>
      )}
 
      <div className="mt-3">
        {!feedback ? (
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!selectedAnswer}
          >
            Submit
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleNext}>
            {currentQuestion + 1 < questions.length ? "Next Question →" : "See Results"}
          </button>
        )}
      </div>
    </div>
  );
};
 
export default QuizApp;