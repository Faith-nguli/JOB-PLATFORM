import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Container } from "react-bootstrap";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "seeker",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const newUser = {
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
      profile: { bio: "", skills: [] },
    };

    fetch("http://localhost:8000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Registration successful!");
        navigate("/login");
      })
      .catch((err) => console.error("Error registering:", err));
  };

  return (
    <div className="register-page">
      <Container className="d-flex justify-content-center align-items-center min-vh-100">
        <Card className="register-card">
          <h3 className="text-center text-primary fw-bold mb-3">Create an Account</h3>
          <p className="text-center text-muted mb-4">
            Join <strong>Jobify</strong> — your next opportunity awaits!
          </p>

          <Form onSubmit={handleRegister}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Choose a strong password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="role">
              <Form.Label>Account Type</Form.Label>
              <Form.Select
                name="role"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="seeker">Job Seeker</option>
                <option value="employer">Employer</option>
              </Form.Select>
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100 mt-3">
              Register
            </Button>

            <div className="text-center mt-3">
              <small>
                Already have an account?{" "}
                <Link to="/login" className="text-decoration-none fw-bold">
                  Login
                </Link>
              </small>
            </div>
          </Form>
        </Card>
      </Container>
    </div>
  );
}
