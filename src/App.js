import React, { useState } from 'react';
import './styles/App.css';
import LoginScreen from './components/LoginScreen';
import OtpScreen from './components/OtpScreen';
import RestaurantList from './components/RestaurantList';
import RestaurantDetail from './components/RestaurantDetail';

function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [userData, setUserData] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const handleLogin = (mobile) => {
    setUserData({ mobile });
    setCurrentScreen('otp');
  };

  const handleOtpVerify = () => {
    setCurrentScreen('restaurants');
  };

  const handleRestaurantSelect = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setCurrentScreen('detail');
  };

  const handleBack = () => {
    setCurrentScreen('restaurants');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      case 'otp':
        return <OtpScreen onVerify={handleOtpVerify} userData={userData} />;
      case 'restaurants':
        return <RestaurantList onRestaurantSelect={handleRestaurantSelect} />;
      case 'detail':
        return (
          <RestaurantDetail 
            restaurant={selectedRestaurant} 
            onBack={handleBack} 
          />
        );
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return (
    <div className="App">
      {renderScreen()}
    </div>
  );
}

export default App;