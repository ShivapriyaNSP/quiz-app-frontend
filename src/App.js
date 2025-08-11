import React, { useState, useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import QuizList from "./components/Quiz/QuizList";
import Quiz from "./components/Quiz/Quiz";
import Results from "./components/Quiz/Results";
import Navbar from "./components/Navbar";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

import "./App.css";

const App = () => {
  const { currentUser } = useContext(AuthContext);
  const [authMode, setAuthMode] = useState("login");

  // Dummy quiz data
  const [quizzes, setQuizzes] = useState([
    {
      id: 1,
      title: "Product Knowledge Quiz",
      description: "Test your knowledge about our new product BankInHands",
      questions: [
        {
          id: 1,
          text: "What is the main services provided by BankInHands?",
          type: "multiple-choice",
          options: [
            "Asset Management",
            "Commercial Services",
            "Corporate banking",
            "All of the above",
          ],
          correctAnswer: "All of the above",
        },
        {
          id: 2,
          text: "How many types of customers are in banking?",
          type: "text",
          correctAnswer: "2",
        },
        {
          id: 3,
          text: "Which of these is NOT a service of Product BankInHands?",
          type: "multiple-choice",
          options: [
            "Asset Management",
            "Corporate banking",
            "External Asset Managers",
            "Retail Banks",
          ],
          correctAnswer: "Retail Banks",
        },
      ],
      active: true,
      week: "2025-08-10",
    },
    {
      id: 2,
      title: "Company Policies Quiz",
      description: "Test your knowledge of company policies",
      questions: [
        {
          id: 1,
          text: "What is the company's remote work policy?",
          type: "text",
          correctAnswer: "Hybrid model",
        },
        {
          id: 2,
          text: "How many vacation days do employees get per year?",
          type: "multiple-choice",
          options: ["10", "15", "20", "25"],
          correctAnswer: "20",
        },
      ],
      active: true,
      week: "2025-08-11",
    },
    {
      id: 3,
      title: "Banking Quiz",
      description: "Mobile or Online Banking",
      questions: [
        {
          id: 1,
          text: "Do you prefer mobile Banking quiz or Online Banking?",
          type: "multiple-choice",
          options: ["mobile", "Online"],
          nextQuestionMap: {
            mobile: 2,
            Online: 3,
          },
        },
        {
          id: 2,
          text: "Mobile Money Identifier is a ____________ digit code?",
          type: "multiple-choice",
          options: ["7", "8", "9"],
          dependsOn: 1,
          dependsOnAnswer: "mobile",
          correctAnswer: "7",
        },
        {
          id: 3,
          text: "What is the full form of IMPS?",
          type: "multiple-choice",
          options: [
            "Immediate Payment Service",
            "Internet Payment Service",
            "International Payment Service",
          ],
          dependsOn: 1,
          dependsOnAnswer: "Online",
          correctAnswer: "Immediate Payment Service",
        },
      ],
      active: true,
      week: "2025-08-10",
    },
    {
      id: 4,
      title: "An Anti-Bribery and Corruption (ABC) policy",
      description: "Test your knowledge of ABC policies",
      questions: [
        {
          id: 1,
          text: " A facilitation payment is not classed as a bribe?",
          options: ["True", "False"],
          correctAnswer: "False",
        },
        {
          id: 2,
          text: "What are the consequences of violating the ABC policy??",
          type: "multiple-choice",
          options: [
            "Disciplinary action",
            "Legal action",
            "Reputational damage",
            "All the Above",
          ],
          correctAnswer: "All the Above",
        },
      ],
      active: true,
      week: "2025-08-18",
    },
  ]);

  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const handleQuizSelect = (quiz) => {
    setSelectedQuiz(quiz);
    setShowResults(false);
    const initialAnswers = {};
    quiz.questions.forEach((question) => {
      initialAnswers[question.id] = "";
    });
    setUserAnswers(initialAnswers);
  };

  const handleAnswerChange = (questionId, answer) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleBackToQuizzes = () => {
    setSelectedQuiz(null);
    setShowResults(false);
  };

  const getVisibleQuestions = (quiz) => {
    if (!quiz) return [];

    const visibleQuestions = [];
    let currentQuestionId = quiz.questions[0].id; // Start with first question

    while (currentQuestionId) {
      const question = quiz.questions.find((q) => q.id === currentQuestionId);
      if (!question) break;

      visibleQuestions.push(question);

      // If user has answered this question and there's a next question mapping
      if (userAnswers[question.id] && question.nextQuestionMap) {
        currentQuestionId = question.nextQuestionMap[userAnswers[question.id]];
      }
      // If no next question mapping, try to find the next question that isn't dependent
      else if (!question.nextQuestionMap) {
        const nextQuestion = quiz.questions.find(
          (q) =>
            q.id > question.id &&
            (!q.dependsOn ||
              (q.dependsOn && userAnswers[q.dependsOn] === q.dependsOnAnswer))
        );
        currentQuestionId = nextQuestion ? nextQuestion.id : null;
      } else {
        currentQuestionId = null;
      }
    }

    return visibleQuestions;
  };

  if (!currentUser) {
    return (
      <div className="app">
        <div className="auth-container">
          {authMode === "login" ? (
            <Login onSwitchMode={() => setAuthMode("register")} />
          ) : (
            <Register onSwitchMode={() => setAuthMode("login")} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <div className="container">
        {!selectedQuiz && !showResults && (
          <QuizList quizzes={quizzes} onSelectQuiz={handleQuizSelect} />
        )}
        {selectedQuiz && !showResults && (
          <Quiz
            quiz={selectedQuiz}
            visibleQuestions={getVisibleQuestions(selectedQuiz)}
            userAnswers={userAnswers}
            onAnswerChange={handleAnswerChange}
            onSubmit={handleSubmit}
            onBack={handleBackToQuizzes}
          />
        )}
        {showResults && (
          <Results
            quiz={selectedQuiz}
            userAnswers={userAnswers}
            onBack={handleBackToQuizzes}
          />
        )}
      </div>
    </div>
  );
};

export default App;
