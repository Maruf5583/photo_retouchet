import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Input from '../../components/Input/Input';
import './Register.css';

const Register = () => {
  return (
    <>
      <Navbar />

      <div className="register-wrapper">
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

        <div className="register-container">
 
          <div className="register-card form-card">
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

                <div className="form-header">
                  <h2>Create your account</h2>
                  <p>Welcome back to us - Let's get back to your account.</p>
                </div>

                <form className="register-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-fields">
                    <Input
                      label="Name"
                      placeholder="Type your name..."
                      required
                    />

                    <Input
                      label="Email"
                      type="email"
                      placeholder="email@gmail.com"
                      required
                    />

                    <Input
                      label="Phone number"
                      type="tel"
                      placeholder="1705-0001111"
                      countryFlag="🇧🇩"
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
                    <a href="/login" className="login-link">
                      Login?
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
                    Have an account? <a href="/login">Login now!</a>
                  </p>
                </div>
              </div>
            </div>
          </div>


          <div className="register-card showcase-card">
            <img
              src="/assets/images/register.png"
              alt="Register Illustration Showcase"
              className="showcase-img"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;