import React from "react";
import { isSameWeek } from "date-fns";

const QuizList = ({ quizzes, onSelectQuiz }) => {
  return (
    <div className="quiz-list">
      <h2>Available Quizzes</h2>
      <div className="quizzes">
        {quizzes
          .filter(
            (quiz) => quiz.active && isSameWeek(new Date(), new Date(quiz.week))
          )
          .map((quiz) => (
            <div
              key={quiz.id}
              className="quiz-card"
              onClick={() => onSelectQuiz(quiz)}
            >
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <div className="quiz-meta">
                <span>Week: {quiz.week}</span>
                <span>Questions: {quiz.questions.length}</span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default QuizList;
