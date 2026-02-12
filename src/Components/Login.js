import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/auth/login", {
        username,
        password,
      });

      // Store the authentication token in localStorage
      localStorage.setItem("authToken", res.data.token);  // Assuming the response contains a 'token' field

      alert("Login successful! Welcome " + res.data.username);
      console.log(res.data);

      // Redirect to the home page (Dashboard)
      navigate("/");
    } catch (err) {
      alert("Login failed: " + err.response?.data?.message || err.message);  // Display error message
    }
  };

  // Navigate to the signup page
  const goToSignup = () => {
    navigate("/signup");  // Navigate to signup page
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      {/* Sign Up Button */}
      <div className="signup-wrapper">
        <button onClick={goToSignup}>Sign Up</button>
      </div>
    </div>
  );
}

export default Login;
