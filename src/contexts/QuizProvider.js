import { useState } from "react";
import QuizContext from "./QuizContext";

export const QuizProvider = ({ children }) => {
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const value = {
    selectedAnswer,
    setSelectedAnswer,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

export default QuizProvider;
