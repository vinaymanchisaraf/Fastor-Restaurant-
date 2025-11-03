
import React, { useState, useEffect } from 'react';
import { getRestaurants } from '../services/api';
import Header from './Header';

const RestaurantList = ({ onRestaurantSelect }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await getRestaurants();
        setRestaurants(data);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) {
    return (
      <div className="screen active">
        <Header />
        <div className="container">
          <div className="loading">Loading restaurants...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen active">
      <Header />
      <div className="container">
        <div className="section-title">
          <h2>Discover Restaurants</h2>
          <p>Find the best places to eat near you</p>
        </div>

        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="restaurant-card"
              onClick={() => onRestaurantSelect(restaurant)}
            >
              <div
                className="restaurant-image"
                style={{ backgroundImage: `url(${restaurant.image})` }}
              ></div>
              <div className="restaurant-info">
                <div className="restaurant-name">{restaurant.name}</div>
                <div className="restaurant-cuisine">{restaurant.cuisine}</div>
                <div className="restaurant-details">
                  <span className="rating">
                    <i className="fas fa-star"></i> {restaurant.rating}
                  </span>
                  <span className="distance">{restaurant.distance}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantList;