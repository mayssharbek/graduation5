
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaBuilding,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
  FaUserPlus,
  FaArrowLeft,
} from "react-icons/fa";

import company1Img from "../../assets/company1.jpg";
import "./CompanyLoginSection.css";

const CompanyLoginSection = ({ title3 }) => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // جلب الشركات المسجلة
    const companies = JSON.parse(
      localStorage.getItem("companyUsers") || "[]"
    );

    // التحقق من البريد وكلمة المرور
    const company = companies.find(
      (item) =>
        item.email.toLowerCase() ===
          formData.email.trim().toLowerCase() &&
        item.password === formData.password
    );

    if (!company) {
      alert("Invalid email or password!");
      return;
    }

    // إزالة تسجيل الدخول السابق للفرد
    localStorage.removeItem("user");

    const authPayload = JSON.stringify({
      email: company.email,
      loggedInAt: Date.now(),
    });

    localStorage.setItem("companyAuth", authPayload);

    if (formData.remember) {
      localStorage.setItem("companyEmail", company.email);
    } else {
      localStorage.removeItem("companyEmail");
    }

    alert("Login successful!");

    navigate("/app/warehouses", { replace: true });
  };

  return (
    <div className="company-login-page">
      <div className="company-login-container">

        <div className="company-login-image">
          <img
            src={company1Img}
            alt="Company Logistics"
            className="company-login-background"
          />
        </div>

        <div className="company-login-form-section">

          <div className="company-login-icon">
            <FaBuilding />
          </div>

          <h1>{title3}</h1>

          <p className="company-login-subtitle">
            Welcome back! Please login to your company account
          </p>

          <form onSubmit={handleSubmit}>

            <div className="company-login-input">
              <FaEnvelope />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="company-login-input">
              <FaLock />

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
                className="company-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="company-login-options">

              <label className="remember-option">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />

                <span>Remember Me</span>
              </label>

              <label>Forgot Password?</label>

            </div>

            <button
              type="submit"
              className="company-login-button"
            >
              <FaSignInAlt />
              Login
            </button>

          </form>

          <div className="company-login-divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <Link
            to="/register/company/signup"
            className="company-create-account"
          >
            <FaUserPlus />
            Create Company Account
          </Link>

          <Link
            to="/register"
            className="company-back-home"
          >
            <FaArrowLeft />
            Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
};

export default CompanyLoginSection;
