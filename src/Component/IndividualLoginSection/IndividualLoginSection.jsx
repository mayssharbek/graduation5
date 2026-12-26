
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./IndividualLoginSection.css";

import loginImage from "../../assets/loginindividual.jpg";

import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
  FaUserPlus,
  FaArrowLeft
} from "react-icons/fa";

const IndividualLoginSection = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // جلب الحسابات الفردية المسجلة
    const users = JSON.parse(
      localStorage.getItem("individualUsers") || "[]"
    );

    // التحقق من البريد الإلكتروني وكلمة المرور
    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() ===
          formData.email.trim().toLowerCase() &&
        user.password === formData.password
    );

    if (!existingUser) {
      alert("Invalid email or password!");
      return;
    }

    // إزالة تسجيل دخول الشركة السابق
    localStorage.removeItem("companyAuth");

    // حفظ بيانات تسجيل الدخول
    const authPayload = JSON.stringify({
      email: existingUser.email,
      loggedInAt: Date.now()
    });

    localStorage.setItem("user", authPayload);

    if (rememberMe) {
      localStorage.setItem(
        "individualEmail",
        existingUser.email
      );
    } else {
      localStorage.removeItem("individualEmail");
    }

    alert("Login successful!");

    navigate("/app/warehouses", { replace: true });
  };

  return (
    <div className="individual-login-page">

      <div className="individual-login-container">

        <div className="individual-login-image">

          <img
            src={loginImage}
            alt="User Login"
            className="login-background-image"
          />

        </div>

        <div className="individual-login-form-section">

          <div className="login-icon">
            <FaUser />
          </div>

          <h1 className="login-title">
            User Login
          </h1>

          <p className="login-subtitle">
            Welcome back! Please login to continue
          </p>

          <form onSubmit={handleSubmit}>

            <div className="login-input-group">

              <FaUser className="login-input-icon" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="login-input-group">

              <FaLock className="login-input-icon" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

            <div className="login-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />

                <span>Remember Me</span>

              </label>

              <label>Forget Password?</label>

            </div>

            <button
              type="submit"
              className="login-submit-button"
            >

              <FaSignInAlt />

              Login

            </button>

          </form>

          <div className="login-divider">

            <span></span>

            <p>or</p>

            <span></span>

          </div>

          <Link
            to="/register/individual/signup"
            className="create-account-button"
          >

            <FaUserPlus />

            Create Account

          </Link>

          <Link
            to="/register"
            className="back-home-link"
          >

            <FaArrowLeft />

            Back to Home

          </Link>

        </div>

      </div>

    </div>
  );
};

export default IndividualLoginSection;
