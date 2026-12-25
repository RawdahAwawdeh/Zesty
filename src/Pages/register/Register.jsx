
import "./Register.css";
import { useNavigate } from "react-router";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    userName: "",
    fullName: "",
    phoneNumber: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const response = await fetch("https://knowledgeshop.runasp.net/api/auth/Account/Register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log(data);

      if (response.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
         console.log("Registration failed:", data);
  alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="Register">
      <h1>Sign Up</h1>

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <input
        type="text"
        name="userName"
        placeholder="User Name"
        onChange={handleChange}
      />

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        onChange={handleChange}
      />

      <input
        type="tel"
        name="phoneNumber"
        placeholder="Phone Number"
        onChange={handleChange}
      />

      <button onClick={handleRegister}>
  Register
</button>
    </div>
  );
}

export default Register;
