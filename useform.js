import { useState } from "react";

export function useForm(initialValues, onSubmit) {
const [values, setValues] = useState(initialValues);

const handleChange = (e) => {
const { name, value } = e.target;
console.log(Field changed: ${name} = ${value});
setValues((prev) => ({ ...prev, [name]: value }));
};

const handleSubmit = (e) => {
e.preventDefault();
console.log("Form submitted:", values);
if (onSubmit) onSubmit(values);
};

return { values, handleChange, handleSubmit };
}