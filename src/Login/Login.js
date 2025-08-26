import React from 'react';
import './Login.css';
import { FaLock, FaUser } from "react-icons/fa";
const Login = () => {
  return (
    <body>
    <div className='background'>
    <div className='wrapper'>
      <form action="" className='login-form'>
        <h1>Login</h1>
        <div className="input-box">
          <input type="text" placeholder='Username' required />
          <FaUser />
        </div>
        <div className="input-box">
          <input type="password" placeholder='Password' required />
          <FaLock />
        </div>
        <div className="forget">
          <label><input type="checkbox"/>Remember me</label>
        </div>
        <div>
          
          <a href="#">Forgot password?</a>
        </div>
          
        <button type="Submit">Login</button>
        <div className="register-link">
          <p>Don't have an account? <a href="#">Register</a></p>
        </div>


      </form>
      </div>
    </div>
    </body>
  );
};

export default Login;