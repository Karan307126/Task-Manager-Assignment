import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import AuthCard from "../components/ui/AuthCard";

import Input from "../components/ui/Input";

import Button from "../components/ui/Button";

import { loginUser } from "../services/authService";

import { useAuth } from "../hooks/useAuth";

const LoginPage = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await loginUser(formData);

      login(response.token, response.user);

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const { user } = useAuth();

  if (user) {
    navigate("/");
  }

  return (
    <AuthCard title="Welcome Back">
      {error && <p className="error-banner">{error}</p>}

      <form onSubmit={handleSubmit}>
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

        <Button loading={loading} type="submit">
          Login
        </Button>
      </form>

      <p>
        Don't have an account?
        <Link to="/register">Register</Link>
      </p>
    </AuthCard>
  );
};

export default LoginPage;
