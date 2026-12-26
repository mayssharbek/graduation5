
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./IndividualSignupSection.css";

import signupImage from "../../assets/signupinvidual.jpg";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserPlus
} from "react-icons/fa";

const IndividualSignupSection = ({ title4 }) => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    customertype: "individual"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // جلب الحسابات المحفوظة سابقاً
    const existingUsers = JSON.parse(
      localStorage.getItem("individualUsers") || "[]"
    );

    // التأكد من عدم تكرار البريد الإلكتروني
    const emailExists = existingUsers.some(
      (user) => user.email.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      alert("This email is already registered!");
      return;
    }

    // تجهيز بيانات المستخدم
    const newUser = {
      ...formData,
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase()
    };

    // حفظ الحساب الجديد
    existingUsers.push(newUser);

    localStorage.setItem(
      "individualUsers",
      JSON.stringify(existingUsers)
    );

    alert("Account created successfully!");

    // الانتقال إلى صفحة تسجيل الدخول
    navigate("/register/individual/login");
  };

  return (
    <div className="individual-signup-page">

      <div className="individual-signup-container">

        <div className="individual-signup-image">

          <img
            src={signupImage}
            alt="Delivery Illustration"
            className="signup-background-image"
          />

        </div>

        <div className="individual-signup-form-section">

          <div className="signup-icon">
            <FaUserPlus />
          </div>

          <h1>{title4}</h1>

          <p className="signup-subtitle">
            Join our logistics platform
          </p>

          <form onSubmit={handleSubmit}>

            <div className="signup-input">
              <FaUser />

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input">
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

            <div className="signup-input">
              <FaPhone />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input">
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
                className="signup-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <button
              type="submit"
              className="signup-button"
            >
              <FaUserPlus />
              Create Account
            </button>

          </form>

          <div className="signup-login-divider">

            <span></span>

            <p>Already have an account?</p>

            <Link to="/register/individual/login">
              Login
            </Link>

            <span></span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default IndividualSignupSection;
