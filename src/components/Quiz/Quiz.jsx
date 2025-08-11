import React from "react";
import Question from "./Question";

const Quiz = ({
  quiz,
  visibleQuestions,
  userAnswers,
  onAnswerChange,
  onSubmit,
  onBack,
}) => {
  const allQuestionsAnswered = visibleQuestions.every(
    (q) => userAnswers[q.id] !== ""
  );

  return (
    <div className="quiz">
      <button onClick={onBack} className="back-button">
        ← Back to Quizzes
      </button>
      <h2>{quiz.title}</h2>
      <p className="quiz-description">{quiz.description}</p>

      <div className="questions">
        {visibleQuestions.map((question) => (
          <Question
            key={question.id}
            question={question}
            answer={userAnswers[question.id]}
            onAnswerChange={(answer) => onAnswerChange(question.id, answer)}
          />
        ))}
      </div>

      {visibleQuestions.length > 0 && (
        <button
          onClick={onSubmit}
          className="submit-button"
          disabled={!allQuestionsAnswered}
        >
          Submit Quiz
        </button>
      )}
    </div>
  );
};

export default Quiz;
