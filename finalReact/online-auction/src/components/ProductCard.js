import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState('');
  const [isEnded, setIsEnded] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const end = new Date(product.endTime).getTime();
      const now = new Date().getTime();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft('⏱ Auction Ended');
        setIsEnded(true);
        clearInterval(interval);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft(`⏳ ${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [product.endTime]);

  return (
    <div className={`product-card ${isEnded ? 'ended' : ''}`}>
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <h3>{product.name}</h3>
      <p>Current Bid: ${product.currentBid}</p>
      <p className="timer">{timeLeft}</p>
      {product.winner && (
        <p className="winner-info">Winner: {product.winner}</p>
      )}
      <div className="product-actions">
        <button onClick={() => navigate(`/product/${product.id}`)}>Description</button>
        {!isEnded && (
          <button onClick={() => navigate(`/bid/${product.id}`)}>Bid</button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
