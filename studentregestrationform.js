import React from "react";
import { useForm } from "./useForm";

export function StudentRegistrationForm() {
  const { values, handleChange, handleSubmit } = useForm(
    { name: "", email: "", password: "", confirmPassword: "" },
    (vals) => console.log("Register:", vals)
  );

  return (
    <form onSubmit={handleSubmit}>
      <h3>Register</h3>
      <input
        name="name"
        placeholder="Full name"
        value={values.name}
        onChange={handleChange}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
      />
      <input
        name="confirmPassword"
        type="password"
        placeholder="Confirm password"
        value={values.confirmPassword}
        onChange={handleChange}
      />
      <button type="submit">Sign Up</button>
    </form>
  );
}
