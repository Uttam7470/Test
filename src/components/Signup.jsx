import React from "react";
import "./Signup.css";
import signupImg from "../assets/signup.png"; 
import googleLogoImg from "../assets/googleLogo.png"; 
const Signup = () => {
  return (
    <div className="signup-container">

      <div className="signup-left">
        <img src={signupImg} alt="Shopping cart with phone" />
      </div>

    
      <div className="signup-right">
        <h2>Create an account</h2>
        <p>Enter your details below</p>

        <form className="signup-form">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email or Phone Number" required />
          <input type="password" placeholder="Password" required />

          <button type="submit" className="btn-primary">Create Account</button>

          <button type="button" className="btn-google">
            <img
              src={googleLogoImg}
              alt="Google"
            />
            Sign up with Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
