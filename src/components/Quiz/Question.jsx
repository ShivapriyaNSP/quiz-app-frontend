import React from "react";

const Question = ({ question, answer, onAnswerChange }) => {
  const handleChange = (e) => {
    onAnswerChange(e.target.value);
  };

  return (
    <div className="question">
      <h3>{question.text}</h3>
      {question.type === "multiple-choice" ? (
        <div className="options">
          {question.options.map((option, index) => (
            <div key={index} className="option">
              <input
                type="radio"
                id={`q${question.id}-opt${index}`}
                name={`question-${question.id}`}
                value={option}
                checked={answer === option}
                onChange={handleChange}
              />
              <label htmlFor={`q${question.id}-opt${index}`}>{option}</label>
            </div>
          ))}
        </div>
      ) : (
        <input
          type="text"
          value={answer}
          onChange={handleChange}
          placeholder="Type your answer here..."
        />
      )}
    </div>
  );
};

export default Question;
