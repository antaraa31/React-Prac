import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    dob: "",
    age: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.firstName) newErrors.firstName = "First name required";
    if (!formData.lastName) newErrors.lastName = "Last name required";
    if (!formData.email) newErrors.email = "Email required";
    if (!formData.contact) newErrors.contact = "Contact number required";
    if (!formData.dob) newErrors.dob = "Date of birth required";
    if (!formData.age) newErrors.age = "Age required";

    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Form submitted successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        contact: "",
        dob: "",
        age: ""
      });
    } else {
      setSuccess("");
    }
  };

  return (
    <div className="form-container">
      <h2>User Details Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className={errors.firstName ? "error-input" : ""}
        />
        <p className="error-text">{errors.firstName}</p>

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className={errors.lastName ? "error-input" : ""}
        />
        <p className="error-text">{errors.lastName}</p>

        <input
          type="text"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? "error-input" : ""}
        />
        <p className="error-text">{errors.email}</p>

        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={formData.contact}
          onChange={handleChange}
          className={errors.contact ? "error-input" : ""}
        />
        <p className="error-text">{errors.contact}</p>

        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          className={errors.dob ? "error-input" : ""}
        />
        <p className="error-text">{errors.dob}</p>

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          className={errors.age ? "error-input" : ""}
        />
        <p className="error-text">{errors.age}</p>

        <button type="submit">SUBMIT</button>
      </form>

      {success && <p className="success-msg">{success}</p>}
    </div>
  );
}

export default App;