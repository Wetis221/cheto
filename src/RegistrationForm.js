import React, { useState } from "react";
import "./RegistrationForm.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Требуется имя.";
    if (!form.email.includes("@")) newErrors.email = "Email должен иметь @.";
    if (form.password.length < 6)
      newErrors.password = "Пароль должен быть минимум из 6 символов..";
    if (form.confirmPassword.length < 6)
      newErrors.confirmPassword = "Пароль для подтверждения должен иметь не менее 6 символов.";
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Пороли РаЗнЫе.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      toast.success("Registration successful!");
      console.log("Form Data:", form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="registration-form">
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>
      <div>
        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>
      <div>
        <label>Confirm Password:</label>
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}
      </div>
      <button type="submit">Register</button>
    </form>
  );
}

export default RegistrationForm;