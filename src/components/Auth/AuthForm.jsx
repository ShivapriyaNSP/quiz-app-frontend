import React from "react";

const AuthForm = ({ title, onSubmit, children }) => {
  return (
    <div className="auth-form">
      <h2>{title}</h2>
      <form onSubmit={onSubmit}>{children}</form>
    </div>
  );
};

export default AuthForm;
