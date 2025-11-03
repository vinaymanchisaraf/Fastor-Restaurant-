
import React, { useState } from 'react';

const LoginScreen = ({ onLogin }) => {
  const [mobile, setMobile] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length === 10) {
      onLogin(mobile);
    } else {
      alert('Please enter a valid 10-digit mobile number');
    }
  };

  return (
    <div className="screen active">
      <div className="login-container">
        <div className="login-title">
          <h1>Welcome to Fastor</h1>
          <p>Discover amazing restaurants near you</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="mobile">Mobile Number</label>
            <input
              type="tel"
              id="mobile"
              placeholder="Enter your mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn">
            Send OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;