import { useContext, useState } from "react";
import UserContext from "./UserContext";

function ProfileForm({ updateProfile }) {
  const { currentUser } = useContext(UserContext);

  const [formData, setFormData] = useState({
    firstName: currentUser.firstName,
    lastName: currentUser.lastName,
    email: currentUser.email
  });

  const [formErrors, setFormErrors] = useState([]);
  const [saveConfirmed, setSaveConfirmed] = useState(false);

  function handleChange(evt) {
    const { name, value } = evt.target;

    setFormData(data => ({
      ...data,
      [name]: value
    }));
  }

  async function handleSubmit(evt) {
    evt.preventDefault();

    const result = await updateProfile(currentUser.username, formData);

    if (result.success) {
      setFormErrors([]);
      setSaveConfirmed(true);
    } else {
      setFormErrors(result.errors);
      setSaveConfirmed(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Profile</h1>

      <p>Username: {currentUser.username}</p>

      <input
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
        placeholder="First Name"
      />

      <input
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
        placeholder="Last Name"
      />

      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />

      {formErrors.length > 0 && (
        <div>
          {formErrors.map(error => (
            <p key={error}>{error}</p>
          ))}
        </div>
      )}

      {saveConfirmed && <p>Profile updated successfully.</p>}

      <button>Save Changes</button>
    </form>
  );
}

export default ProfileForm;