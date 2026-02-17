import React, { useState } from "react";
import "./Login.css";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";



function LoginScreen({onLogin}){
    const navigate = useNavigate()
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 

   const handleSubmit = async (e) => {
    e.preventDefault();
    // setError("");

    try{
       const res = await api.post("/auth/login", { email, password });
       console.log(res.data)
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
    //   navigate("/")
    onLogin()
   
        navigate(`/${res.data.user.role.toLowerCase()}/dashboard`)
    

    
    } catch(err) {
      console.log("Invalid Credentials");
    }
   
  };
 return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}


export default LoginScreen