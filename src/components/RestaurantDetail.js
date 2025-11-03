
import React, { useState, useRef } from 'react';
import Header from './Header';

const RestaurantDetail = ({ restaurant, onBack }) => {
  const [logoPosition, setLogoPosition] = useState({ x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const imageRef = useRef(null);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateLogoPosition(e);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    updateLogoPosition(e);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const updateLogoPosition = (e) => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setLogoPosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y))
    });
  };

  const handleShare = async () => {
    if (!imageRef.current) return;

    try {
      // Create a canvas to draw the image with logo
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.crossOrigin = 'anonymous';
      img.onload = async () => {
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Draw the restaurant image
        ctx.drawImage(img, 0, 0);
        
        // Draw the Fastor logo
        ctx.fillStyle = '#ff6b6b';
        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Fastor', (logoPosition.x / 100) * img.width, (logoPosition.y / 100) * img.height);
        
        // Convert to blob and share
        canvas.toBlob(async (blob) => {
          const file = new File([blob], 'restaurant-image.png', { type: 'image/png' });
          
          if (navigator.share && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({
                files: [file],
                title: `Check out ${restaurant.name}`,
                text: `I found this amazing restaurant: ${restaurant.name}`
              });
            } catch (error) {
              console.log('Sharing cancelled or failed');
            }
          } else {
            // Fallback: download the image
            const link = document.createElement('a');
            link.download = 'restaurant-image.png';
            link.href = URL.createObjectURL(blob);
            link.click();
          }
        });
      };
      
      img.src = restaurant.image;
    } catch (error) {
      console.error('Error sharing image:', error);
      alert('Sharing failed. Please try again.');
    }
  };

  return (
    <div className="screen active">
      <Header onBack={onBack} showBackButton={true} />
      <div className="container">
        <div className="image-editor">
          <div className="image-container">
            <img
              ref={imageRef}
              id="restaurantImage"
              src={restaurant.image}
              alt={restaurant.name}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
            <div
              className="logo-overlay draggable"
              style={{
                left: `${logoPosition.x}%`,
                top: `${logoPosition.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onMouseDown={handleMouseDown}
            >
              <i className="fas fa-utensils"></i>
              <span>Fastor</span>
            </div>
          </div>
          <div className="editor-controls">
            <button id="shareBtn" className="btn btn-secondary" onClick={handleShare}>
              <i className="fas fa-share-alt"></i> Share Image
            </button>
            <p className="hint">Drag the logo to reposition it</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;