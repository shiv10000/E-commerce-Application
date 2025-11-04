import React, { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout, loadMe } from "../../app/features/user/userSlice";
import "./UserProfile.css";

const UserProfile = () => {
  const { user, isLoggedIn } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // try to load user from backend if token exists
    if (localStorage.getItem("auth_token")) {
      dispatch(loadMe()).catch(() => {});
    }
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
  };

  if (!isLoggedIn || !user) {
    return (
      <div className="user-profile-container">
        <button
          className="user-profile-button signin-cta"
          onClick={() => navigate("/login")}
          aria-label="Sign in"
        >
          <div className="user-profile-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="black"
              className="user-icon"
            >
              <path
                fillRule="evenodd"
                d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="user-profile-info">
            <span className="user-greeting">Hello</span>
            <span className="user-menu-text">Sign in</span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="user-profile-container" ref={dropdownRef}>
      <button
        className="user-profile-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="User Account Menu"
      >
        <div className="user-profile-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="black"
            className="user-icon"
          >
            <path
              fillRule="evenodd"
              d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="user-profile-info">
          <span className="user-greeting">Hello, {user.name}</span>
          <span className="user-menu-text">Account & Lists</span>
        </div>
      </button>

      {isOpen && (
        <div className="user-profile-dropdown">
          <div className="dropdown-header">
            <div className="user-name-section">
              <h3>{user.name}</h3>
              <p className="user-email">{user.email}</p>
            </div>
          </div>

          <div className="dropdown-section">
            <div className="dropdown-section-title">Your Account</div>
            <a href="#" className="dropdown-link">
              <span>Your Orders</span>
            </a>
            <a href="#" className="dropdown-link">
              <span>Your Wishlist</span>
            </a>
            <a href="#" className="dropdown-link">
              <span>Your Recommendations</span>
            </a>
            <a href="#" className="dropdown-link">
              <span>Your Account</span>
            </a>
          </div>

          <div className="dropdown-section">
            <div className="dropdown-section-title">Your Addresses</div>
            <div className="address-section">
              <div className="address-label">Default Address:</div>
              <div className="address-content">
                {user.address.street}
                <br />
                {user.address.city}, {user.address.state} {user.address.zipCode}
                <br />
                {user.address.country}
              </div>
              <a href="#" className="dropdown-link manage-address">
                Manage Addresses
              </a>
            </div>
          </div>

          <div className="dropdown-section">
            <div className="dropdown-section-title">Help & Settings</div>
            <a href="#" className="dropdown-link">
              <span>Customer Service</span>
            </a>
            <a href="#" className="dropdown-link">
              <span>Settings</span>
            </a>
            <button className="dropdown-link logout-button" onClick={handleLogout}>
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;

