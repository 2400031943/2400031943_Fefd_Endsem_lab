import React from "react";
import { useForm } from "./useForm";

export function StudentLoginForm() {
const { values, handleChange, handleSubmit } = useForm(
{ email: "", password: "" },
(vals) => console.log("Login:", vals)
);

return (
<form onSubmit={handleSubmit}>
<h3>Login</h3>
<input name="email" type="email" placeholder="Email" value={values.email} onChange={handleChange} />
<input name="password" type="password" placeholder="Password" value={values.password} onChange={handleChange} />
<button type="submit">Login</button>
</form>
);
}