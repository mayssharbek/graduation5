
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import companyImage from "../../assets/companySignUp.jpg";

import {
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
} from "react-icons/fa";

import "./CompanySignupSection.css";

const CompanySignupSection = () => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    companyname: "",
    companytype: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    customertype: "company"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // جلب الشركات المسجلة سابقاً
    const existingCompanies = JSON.parse(
      localStorage.getItem("companyUsers") || "[]"
    );

    // التأكد من عدم تكرار البريد الإلكتروني
    const emailExists = existingCompanies.some(
      (company) =>
        company.email.toLowerCase() ===
        formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      alert("This email is already registered!");
      return;
    }

    // تجهيز بيانات الشركة الجديدة
    const newCompany = {
      ...formData,
      companyname: formData.companyname.trim(),
      email: formData.email.trim().toLowerCase(),
      rememberMe: rememberMe
    };

    // حفظ الشركة
    existingCompanies.push(newCompany);

    localStorage.setItem(
      "companyUsers",
      JSON.stringify(existingCompanies)
    );

    // حفظ البريد إذا تم اختيار Remember Me
    if (rememberMe) {
      localStorage.setItem(
        "companyEmail",
        newCompany.email
      );
    }

    alert("Company account created successfully!");

    // الانتقال إلى صفحة تسجيل الدخول
    navigate("/register/company/login");
  };

  return (
    <div className="company-signup-page">

      <div className="company-signup-container">

        <div className="company-image-section">

          <img
            src={companyImage}
            alt="Company"
            className="company-background-image"
          />

        </div>

        <div className="company-form-section">

          <div className="company-icon">
            <FaBuilding />
          </div>

          <h1>Create Company Account</h1>

          <form onSubmit={handleSubmit}>

            <div className="company-input-group">

              <FaBuilding />

              <input
                type="text"
                name="companyname"
                placeholder="Company Name"
                value={formData.companyname}
                onChange={handleChange}
                required
              />

            </div>

            <div className="company-input-group">

              <FaBuilding />

              <input
                type="text"
                name="companytype"
                placeholder="Company Type"
                value={formData.companytype}
                onChange={handleChange}
                required
              />

            </div>

            <div className="company-input-group">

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

            <div className="company-input-group">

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

            <div className="company-input-group">

              <FaMapMarkerAlt />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />

            </div>

            <div className="company-input-group">

              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={8}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

            <div className="remember-me">

              <label>

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />

                Remember Me

              </label>

            </div>

            <button
              type="submit"
              className="company-submit-button"
            >
              <FaUserPlus />
              Create Account
            </button>

          </form>

          <div className="company-divider">

            <span></span>

            <p>or</p>

            <span></span>

          </div>

          <div className="company-login">

            <span>Already have an account?</span>

            <Link to="/register/company/login">
              Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );

};

export default CompanySignupSection;
