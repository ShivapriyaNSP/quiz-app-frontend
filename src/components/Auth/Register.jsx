import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import AuthForm from "./AuthForm";

const Register = ({ onSwitchMode }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { register } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !name) {
      setError("Please fill in all fields");
      return;
    }

    const success = register(email, password, name);
    if (!success) {
      setError("Email already registered");
    }
  };

  return (
    <AuthForm title="Register" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}
      <div className="form-group">
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="auth-button">
        Register
      </button>
      <div className="auth-switch">
        Already have an account?{" "}
        <button type="button" onClick={onSwitchMode}>
          Login
        </button>
      </div>
    </AuthForm>
  );
};

export default Register;
