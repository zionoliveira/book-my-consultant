import React, { useState } from "react";
import { Button, FormControl, InputLabel, Input, FormHelperText } from "@mui/material";
import "./login.css";

const LoginTab = ({ onLogin, onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleLogin = async () => {
    setEmailError("");
    setPasswordError("");
    setLoginError("");

    let hasError = false;

    if (email.trim() === "") {
      setEmailError("Please fill out this field");
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError("Enter valid Email");
      hasError = true;
    }

    if (password.trim() === "") {
      setPasswordError("Please fill out this field");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save access token if provided
        if (data.accessToken) {
          localStorage.setItem("accessToken", data.accessToken);
        }
        // Login successful
        onLogin(email);
        onClose();
      } else {
        setLoginError(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("An error occurred while logging in");
    }
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setEmailError("");
    setLoginError("");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordError("");
    setLoginError("");
  };

  return (
    <div className="login-container-5">
      <FormControl fullWidth margin="normal" error={Boolean(emailError)}>
        <InputLabel htmlFor="email">Email</InputLabel>
        <Input
          id="email"
          value={email}
          onChange={handleEmailChange}
          type="email"
        />
        {emailError && <FormHelperText>{emailError}</FormHelperText>}
      </FormControl>

      <FormControl fullWidth margin="normal" error={Boolean(passwordError)}>
        <InputLabel htmlFor="password">Password</InputLabel>
        <Input
          id="password"
          value={password}
          onChange={handlePasswordChange}
          type="password"
        />
        {passwordError && <FormHelperText>{passwordError}</FormHelperText>}
      </FormControl>

      {loginError && (
        <FormHelperText error style={{ marginTop: "8px" }}>
          {loginError}
        </FormHelperText>
      )}

      <div style={{ marginTop: "20px" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleLogin}
          fullWidth
        >
          LOGIN
        </Button>
      </div>
    </div>
  );
};

export default LoginTab;
