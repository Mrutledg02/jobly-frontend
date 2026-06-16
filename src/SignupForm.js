import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignupForm({ signup }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    firstName: "",
    lastName: "",
    email: ""
  });

  const [formErrors, setFormErrors] = useState([]);

  function handleChange(evt) {
    const { name, value } = evt.target;
    setFormData(data => ({
      ...data,
      [name]: value
    }));
  }

  async function handleSubmit(evt) {
    evt.preventDefault();

    const result = await signup(formData);

    if (result.success) {
        navigate("/");
    } else {
        setFormErrors(result.errors);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Signup</h1>

      <input name="username" value={formData.username} onChange={handleChange} placeholder="Username" />
      <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Password" />
      <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" />
      <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" />
      <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />

      {formErrors.length > 0 && (
        <div>
            {formErrors.map(error => (
            <p key={error}>{error}</p>
            ))}
        </div>
      )}

      <button>Submit</button>
    </form>
  );
}

export default SignupForm;