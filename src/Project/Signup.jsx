import React, { useState } from "react";
import'../New_style/Singnup.scss'
import { Link } from "react-router-dom";
function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
 
const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) return;

    try {
      const response = await fetch("https://api.example.com/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      console.log("Form submitted:", response);
    } catch (error) {
      console.log(error);
    }
     const handleClick = () => {
    nav("/Homepage");
  };
}
  return (
    <div className="container">
    <form  onSubmit={handleSubmit}>
        <h2>LOGIN</h2>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        /> <br /><br /> <br />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        /> <br /><br /> <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        /> <br /> <br /> <br />
        <button onSubmit={handleChange}>
          <Link to='/homepage'>Login</Link>
           </button>
      </form>
    </div>
    
  );
}
export default Signup;

