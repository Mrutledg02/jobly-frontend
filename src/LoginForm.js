import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm({ login }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "testuser",
    password: "password"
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

    const result = await login(formData);

    if (result.success) {
        navigate("/");
    } else {
        setFormErrors(result.errors);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

      <input
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
      />

      <input
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
      />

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

export default LoginForm;