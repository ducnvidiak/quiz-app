import { useState, useEffect } from "react";
import Question from "./Question";
import Result from "./Result";
import QuizProvider from "../contexts/QuizProvider";

const initialQuizData = [
  {
    question: "What is the capital of France?",
    answers: ["Paris", "London", "Berlin", "Madrid"],
    correctAnswer: "Paris",
  },
  {
    question: "What is the largest planet in our solar system?",
    answers: ["Jupiter", "Saturn", "Mars", "Earth"],
    correctAnswer: "Jupiter",
  },
];

const QuizApp = () => {
  const [quizData, setQuizData] = useState(initialQuizData);
  const [displayQuestions, setDisplayQuestions] = useState(initialQuizData);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [newQuestion, setNewQuestion] = useState({
    question: "",
    answers: ["", ""],
    correctAnswer: "",
  });

  useEffect(() => {
    setDisplayQuestions(quizData);
  }, [quizData]);

  const handleNewQuestionChange = (field, value) => {
    setNewQuestion((prev) => ({ ...prev, [field]: value }));
  };

  const handleNewAnswerChange = (index, value) => {
    const updatedAnswers = [...newQuestion.answers];
    updatedAnswers[index] = value;
    setNewQuestion((prev) => ({ ...prev, answers: updatedAnswers }));
  };

  const handleAddOption = () => {
    setNewQuestion((prev) => ({ ...prev, answers: [...prev.answers, ""] }));
  };

  const handleRemoveOption = (index) => {
    if (newQuestion.answers.length <= 2) return;

    const updatedAnswers = newQuestion.answers.filter((_, optionIndex) => optionIndex !== index);
    const updatedCorrectAnswer = updatedAnswers.includes(newQuestion.correctAnswer)
      ? newQuestion.correctAnswer
      : "";

    setNewQuestion((prev) => ({
      ...prev,
      answers: updatedAnswers,
      correctAnswer: updatedCorrectAnswer,
    }));
  };

  const handleAddQuestion = () => {
    if (
      !newQuestion.question.trim() ||
      newQuestion.answers.some((answer) => !answer.trim()) ||
      !newQuestion.correctAnswer
    ) {
      return;
    }

    const questionToAdd = {
      question: newQuestion.question.trim(),
      answers: newQuestion.answers.map((answer) => answer.trim()),
      correctAnswer: newQuestion.correctAnswer,
    };

    setQuizData((prev) => [...prev, questionToAdd]);
    setNewQuestion({ question: "", answers: ["", ""], correctAnswer: "" });
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    const current = displayQuestions[currentQuestion];
    const isCorrect = selectedAnswer === current.correctAnswer;
    setFeedback(isCorrect ? "correct" : "wrong");
    if (isCorrect) setScore((prev) => prev + 1);
  };

  const handleNext = () => {
    const nextIndex = currentQuestion + 1;
    if (nextIndex < displayQuestions.length) {
      setCurrentQuestion(nextIndex);
      setSelectedAnswer("");
      setFeedback(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setIsFinished(false);
    setFeedback(null);
  };

  const canAddQuestion =
    newQuestion.question.trim() &&
    newQuestion.answers.every((answer) => answer.trim()) &&
    newQuestion.correctAnswer;

  if (isFinished) {
    return <Result score={score} total={displayQuestions.length} onRestart={handleRestart} />;
  }

  return (
    <div className="container py-5" style={{ maxWidth: "700px" }}>
      <div className="card mb-4 p-4">
        <h4 className="mb-3">Add question to the quiz</h4>
        <div className="mb-3">
          <label className="form-label">Question</label>
          <input
            className="form-control"
            value={newQuestion.question}
            onChange={(e) => handleNewQuestionChange("question", e.target.value)}
            placeholder="Enter new question"
          />
        </div>
        {newQuestion.answers.map((answer, index) => (
          <div className="mb-3 d-flex gap-2" key={index}>
            <div className="flex-grow-1">
              <label className="form-label">Answer {index + 1}</label>
              <input
                className="form-control"
                value={answer}
                onChange={(e) => handleNewAnswerChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
              />
            </div>
            <div className="d-flex align-items-end">
              <button
                className="btn btn-outline-danger"
                type="button"
                onClick={() => handleRemoveOption(index)}
                disabled={newQuestion.answers.length <= 2}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="mb-3">
          <button className="btn btn-outline-primary" type="button" onClick={handleAddOption}>
            Add Option
          </button>
        </div>

        <div className="mb-3">
          <label className="form-label">Correct answer</label>
          <select
            className="form-select"
            value={newQuestion.correctAnswer}
            onChange={(e) => handleNewQuestionChange("correctAnswer", e.target.value)}
          >
            <option value="">Select correct answer</option>
            {newQuestion.answers.map((answer, index) => (
              <option key={index} value={answer}>
                {answer || `Answer ${index + 1}`}
              </option>
            ))}
          </select>
        </div>
        <button className="btn btn-secondary" onClick={handleAddQuestion} disabled={!canAddQuestion}>
          Add Question
        </button>
      </div>

      {displayQuestions.length === 0 ? (
        <div className="alert alert-warning">No questions yet. Add a question to start the quiz.</div>
      ) : (
        <QuizProvider>
          <Question
            questionNumber={currentQuestion + 1}
            question={displayQuestions[currentQuestion].question}
            options={displayQuestions[currentQuestion].answers}
          />

          {feedback && (
            <div className={`alert mt-3 ${feedback === "correct" ? "alert-success" : "alert-danger"}`}>
              {feedback === "correct"
                ? "✅ Correct!"
                : `❌ Wrong! Correct answer: ${displayQuestions[currentQuestion].correctAnswer}`}
            </div>
          )}

          <div className="mt-3">
            {!feedback ? (
              <button className="btn btn-primary" onClick={handleSubmit} disabled={!selectedAnswer}>
                Submit
              </button>
            ) : (
              <button className="btn btn-success" onClick={handleNext}>
                {currentQuestion + 1 < displayQuestions.length ? "Next Question →" : "See Results"}
              </button>
            )}
          </div>
        </QuizProvider>
      )}
    </div>
  );
};

export default QuizApp;