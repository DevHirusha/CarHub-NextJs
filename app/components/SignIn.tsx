"use client";

import Link from "next/link";
import { FaApple, FaFacebookF, FaCarSide, FaArrowLeft } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";

const SignIn = () => {
  return (
    <main className="signin-page">
      <div className="signin-container">
        {/* Left Side */}
        <div className="signin-image">
          <div className="signin-overlay">
            <div className="signin-image-content">
              <span className="signin-tagline">PREMIUM CAR RENTAL</span>
            </div>

            <span className="signin-image-footer">
              Drive Your Journey with Car Rental.
            </span>
          </div>
        </div>

        {/* Right Side */}
        <div className="signin-form-section">
          <Link href="/" className="signin-back">
            <FaArrowLeft />
            Back to Home
          </Link>

          <div className="signin-content">
            <div className="signin-icon">
              <FaCarSide />
            </div>

            <span className="signin-welcome">WELCOME TO CAR RENTAL</span>

            <h2>Welcome Back!</h2>

            <p className="signin-description">
              Sign in to your account and continue your journey with us.
            </p>

            <div className="signin-buttons">
              <button className="social-btn google-btn">
                <FcGoogle className="google-icon" />
                Continue with Google
              </button>

              <button className="social-btn apple-btn">
                <FaApple />
                Continue with Apple
              </button>

              <button className="social-btn facebook-btn">
                <FaFacebookF />
                Continue with Facebook
              </button>
            </div>

            <div className="signin-divider">
              <span>QUICK & SECURE SIGN IN</span>
            </div>

            <p className="signin-terms">
              By continuing, you agree to our{" "}
              <Link href="/terms">Terms of Service</Link> and{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignIn;
