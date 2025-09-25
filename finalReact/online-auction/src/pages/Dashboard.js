import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { AuctionContext } from '../context/AuctionContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const { products } = useContext(AuctionContext);
  const navigate = useNavigate();

  // Mock stats: count bids placed and items won by user (if you want to expand, store bids per user)
  // For now, just show placeholders
  const bidsPlaced = 0;
  const itemsWon = 0;
  const highestBids = 0;

  return (
    <div className="dashboard-container">
      <h1>Welcome, {user?.username || 'User'}!</h1>
      <div className="dashboard-stats">
        <div>Bids placed: {bidsPlaced}</div>
        <div>Items won: {itemsWon}</div>
        <div>Current highest bids: {highestBids}</div>
      </div>
      <div className="dashboard-actions">
        <button onClick={() => navigate('/auctions')}>Browse Auctions</button>
        <button onClick={() => navigate('/profile')}>View Profile</button>
        <button onClick={logout}>Log Out</button>
      </div>
    </div>
  );
};

export default Dashboard; 