import React from "react";

const Results = ({ quiz, userAnswers, onBack }) => {
  // Filter to only show questions that were actually answered
  const answeredQuestions = quiz.questions.filter(
    (question) =>
      userAnswers[question.id] !== undefined && userAnswers[question.id] !== ""
  );

  const calculateScore = () => {
    // Only calculate score if there are questions with correct answers
    const scorableQuestions = answeredQuestions.filter(
      (q) => q.correctAnswer && !q.nextQuestionMap
    );

    if (scorableQuestions.length === 0) return null;

    let correct = 0;
    scorableQuestions.forEach((question) => {
      if (userAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / scorableQuestions.length) * 100);
  };

  const score = calculateScore();

  // Determine if a question should show correct/incorrect status
  const shouldShowStatus = (question) => {
    return question.correctAnswer && !question.nextQuestionMap;
  };

  return (
    <div className="results">
      <button onClick={onBack} className="back-button">
        ← Back to Quizzes
      </button>
      <h2>Quiz Results: {quiz.title}</h2>

      {score !== null && (
        <div className={`score-display ${score >= 70 ? "pass" : "fail"}`}>
          Your Score: {score}%
          <div className="score-detail">
            (Based on{" "}
            {
              answeredQuestions.filter(
                (q) => q.correctAnswer && !q.nextQuestionMap
              ).length
            }{" "}
            scored questions)
          </div>
        </div>
      )}

      <div className="answers-review">
        {answeredQuestions.map((question) => (
          <div key={question.id} className="question-result">
            <h3>{question.text}</h3>
            <p>Your answer: {userAnswers[question.id]}</p>
            {question.correctAnswer && (
              <>
                <p>Correct answer: {question.correctAnswer}</p>
                {shouldShowStatus(question) && (
                  <div
                    className={`status ${
                      userAnswers[question.id] === question.correctAnswer
                        ? "correct"
                        : "incorrect"
                    }`}
                  >
                    {userAnswers[question.id] === question.correctAnswer
                      ? "✓ Correct"
                      : "✗ Incorrect"}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Results;
