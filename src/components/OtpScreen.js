
import React, { useState } from 'react';

const OtpScreen = ({ onVerify, userData }) => {
  const [otp, setOtp] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp === '123456') {
      onVerify();
    } else {
      alert('Invalid OTP. Please use 123456 for demo.');
    }
  };

  return (
    <div className="screen active">
      <div className="login-container">
        <div className="login-title">
          <h1>Verify OTP</h1>
          <p>Enter the OTP sent to {userData?.mobile}</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="otp">OTP</label>
            <input
              type="text"
              id="otp"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              required
            />
          </div>
          <div className="otp-info">
            <p>Use <strong>123456</strong> as OTP for demo</p>
          </div>
          <button type="submit" className="btn">
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default OtpScreen;