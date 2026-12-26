import { Link } from "react-router-dom";
import "./AccountSelectionSection.css";

import {
  FaBoxes,
  FaArrowRight
} from "react-icons/fa";

import individualImage from "../../assets/invidual.jpg";
import companyImage from "../../assets/company1.jpg";

const AccountSelectionSection = ({ title1 }) => {
  return (
    <div className="account-page">

      <div className="account-container">
        <h1 className="account-title">
          {title1}
        </h1>

        <div className="title-decoration">
          <span></span>
          <FaBoxes />
          <span></span>
        </div>

        <div className="welcome-section">
          <h2>Welcome!</h2>
          <p>Choose the type of account you want to create</p>
        </div>

        <div className="account-cards">

          <div className="account-card">

            <div className="card-image individual-image">
              <img
                src={individualImage}
                alt="Individual Account"
              />
            </div>

            <div className="card-content">
              <h3>Individual Account</h3>

              <p>
                Create an account as an individual user
              </p>

              <Link
                to="/register/individual/signup"
                className="account-button"
              >
                <span>
                  Create Individual
                  <br />
                  Account
                </span>

                <FaArrowRight />
              </Link>
            </div>

          </div>

          <div className="account-card">

            <div className="card-image company-image">
              <img
                src={companyImage}
                alt="Company Account"
              />
            </div>

            <div className="card-content">
              <h3>Company Account</h3>

              <p>
                Create an account for your Company
              </p>

              <Link
                to="/register/company/signup"
                className="account-button"
              >
                <span>
                  Create Company
                  <br />
                  Account
                </span>

                <FaArrowRight />
              </Link>
            </div>

          </div>

        </div>

        <div className="account-footer">
          Together for a more efficient logistics network
          <FaBoxes />
        </div>

      </div>

    </div>
  );
};

export default AccountSelectionSection;
