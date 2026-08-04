import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/login.css";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  try {

    const response = await axios.get("http://localhost:3000/users");

    const users = response.data;

    const validUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (validUser) {
      alert("Login Successful!");
      navigate("/home");
    } else {
      alert("Invalid Email or Password");
    }

  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
  }
};
  return (
    <div className="login">

      <h1>Login</h1>

      <form onSubmit={handleLogin}>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p className="register-text">
          Don't have an account?
          <Link to="/reg"> Register</Link>
        </p>

      </form>

    </div>
  );
};

export default Login;