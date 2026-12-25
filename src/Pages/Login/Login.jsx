
import "./Login.css";
import { useNavigate } from "react-router";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const response = await fetch(
        "https://knowledgeshop.runasp.net/api/auth/Account/Login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();
      console.log(data);

      if (response.ok && data.success) {
  localStorage.setItem("token", data.accessToken);

  login({
    name: "Rawdah Awawdeh",
  });

  navigate("/");

      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="Login">
      <h1>Login Page</h1>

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

      <button onClick={handleLogin}>Login</button>

      <button onClick={() => navigate("/register")}>
        Register
      </button>
    </div>
  );
}

export default Login;
