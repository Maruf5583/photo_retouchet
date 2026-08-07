import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Input from '../../components/Input/Input';
import './Login.css';

const Login = () => {
  return (
    <>
      <Navbar />

      <div className="login-wrapper">
        <img
          src="/assets/images/login/botton_left.svg"
          alt=""
          className="bg-vector vector-left"
        />
        <img
          src="/assets/images/login/top_right.svg"
          alt=""
          className="bg-vector vector-right"
        />

        <div className="login-container">
    
          <div className="login-card form-card">
            <div className="form-card-inner">
       
              <div className="brand-logo">
                <img
                  src="/assets/icons/logo.png"
                  alt=""
                  className="brand-logo-icon"
                />
                <span className="brand-logo-text">
                  <span className="brand-logo-text-top">PHOTO</span>
                  <span className="brand-logo-text-bottom">RETOUCHER</span>
                </span>
              </div>

              <div className="form-content">
                {/* Header */}
                <div className="form-header">
                  <h2>Welcome Back</h2>
                  <p>Welcome back to us - Let's get back to your account.</p>
                </div>

                <form className="login-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-fields">
                    <Input
                      label="Email"
                      type="email"
                      placeholder="email@gmail.com"
                      required
                    />

                    <Input
                      label="Password"
                      type="password"
                      placeholder="********"
                      required
                    />
                  </div>


                  <div className="form-options">
                    <label className="checkbox-container">
                      <input type="checkbox" defaultChecked />
                      <span>Remember Password!</span>
                    </label>
                    <a href="#forgot-password" className="forgot-link">
                      Forgot Password?
                    </a>
                  </div>

  
                  <button type="submit" className="submit-btn">
                    Sign Up
                  </button>
                </form>


                <div className="divider">
                  <span>Or</span>
                </div>

        
                <div className="bottom-block">
                  <div className="social-login">
                    <button type="button" className="social-btn" aria-label="Continue with Google">
                      <img src="/assets/icons/google.png" alt="" />
                    </button>
                    <button type="button" className="social-btn" aria-label="Continue with Facebook">
                      <img src="/assets/icons/facebook.png" alt="" />
                    </button>
                    <button type="button" className="social-btn" aria-label="Continue with Apple">
                      <img src="/assets/icons/apple.png" alt="" />
                    </button>
                  </div>

                  <p className="bottom-register-text">
                    Don't have an account? <a href="/register">Register now!</a>
                  </p>
                </div>
              </div>
            </div>
          </div>


          <div className="login-card showcase-card">
            <img
              src="/assets/images/login.png"
              alt="Login Illustration Showcase"
              className="showcase-img"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;