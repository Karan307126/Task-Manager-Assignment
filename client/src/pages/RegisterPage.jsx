import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import AuthCard from "../components/ui/AuthCard";

import Input from "../components/ui/Input";

import Button from "../components/ui/Button";

import { registerUser } from "../services/authService";

import { useAuth } from "../hooks/useAuth";

const RegisterPage = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);

      const response = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      login(response.token, response.user);

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const { user } = useAuth();

  if (user) {
    navigate("/");
  }

  return (
    <AuthCard title="Create Account">
      {error && <p className="error-banner">{error}</p>}

      <form onSubmit={handleSubmit}>
        <Input
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        <Button loading={loading} type="submit">
          Register
        </Button>
      </form>

      <p>
        Already have an account?
        <Link to="/login">Login</Link>
      </p>
    </AuthCard>
  );
};

export default RegisterPage;
