import React from 'react';
import '../css_page/welcome.css'; // ❌ Remove this if unused


const Welcome = () => {
  const handleTouch = () => {
    // Add your navigation logic here
    console.log("Navigating to main application...");
    // Example: navigate('/dashboard') or window.location.href = '/main'
  };

  return (
    <div className="welcome-container" onClick={handleTouch}>
      <div className="content">
        <div className="logo">
          <span className="logo-icon"></span>
          <h1>DocSpot</h1>
        </div>
        <p className="tagline">Where AI and Doctors Work Together</p>
        <h2 className="welcome-text">Welcome to DocSpot</h2>
        <p className="tap-instruction">Tap anywhere to continue</p>
      </div>
    </div>
  );
};

export default Welcome;