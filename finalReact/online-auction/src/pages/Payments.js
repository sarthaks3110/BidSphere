import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './Payments.css';

const Payments = () => {
  const { user } = useContext(AuthContext);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalSpent, setTotalSpent] = useState(0);
  const [filter, setFilter] = useState('all'); // all, pending, completed, failed

  useEffect(() => {
    if (user) {
      fetchPayments();
      fetchTotalSpent();
    }
  }, [user, filter]);

  const fetchPayments = async () => {
    try {
      let response;
      if (filter === 'all') {
        response = await axios.get(`http://localhost:8080/api/payments/user/${user.id}`);
      } else {
        response = await axios.get(`http://localhost:8080/api/payments/status/${filter.toUpperCase()}`);
        // Safe filter for current user
        response.data = response.data.filter(payment => payment.user?.id === user.id);
      }
      setPayments(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching payments:', error);
      setError('Failed to load payments');
      setLoading(false);
    }
  };
  

  const fetchTotalSpent = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/payments/user/${user.id}/total-spent`);
      setTotalSpent(response.data);
    } catch (error) {
      console.error('Error fetching total spent:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED': return 'green';
      case 'PENDING': return 'orange';
      case 'FAILED': return 'red';
      case 'CANCELLED': return 'gray';
      default: return 'black';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return <div className="loading">Loading payments...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="payments-page">
      <div className="payments-header">
        <h2>Payment History</h2>
        <div className="total-spent">
          <span>Total Spent: {formatAmount(totalSpent)}</span>
        </div>
      </div>

      <div className="payments-filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Payments
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
        <button 
          className={`filter-btn ${filter === 'failed' ? 'active' : ''}`}
          onClick={() => setFilter('failed')}
        >
          Failed
        </button>
      </div>

      <div className="payments-list">
        {payments.length === 0 ? (
          <div className="no-payments">
            <p>No payments found.</p>
          </div>
        ) : (
          payments.map(payment => (
            <div key={payment.id} className="payment-card">
              <div className="payment-header">
                <div className="payment-info">
                  <h3>{payment.auctionItem?.name || 'Unknown Item'}</h3>
                  <p className="payment-id">Payment ID: {payment.id}</p>
                </div>
                <div className="payment-status">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(payment.status) }}
                  >
                    {payment.status}
                  </span>
                </div>
              </div>
              
              <div className="payment-details">
                <div className="payment-amount">
                  <strong>Amount: {formatAmount(payment.amount)}</strong>
                </div>
                <div className="payment-method">
                  <span>Method: {payment.paymentMethod || 'N/A'}</span>
                </div>
                <div className="payment-date">
                  <span>Date: {formatDate(payment.timestamp)}</span>
                </div>
                {payment.transactionId && (
                  <div className="transaction-id">
                    <span>Transaction ID: {payment.transactionId}</span>
                  </div>
                )}
                {payment.processedAt && (
                  <div className="processed-date">
                    <span>Processed: {formatDate(payment.processedAt)}</span>
                  </div>
                )}
              </div>

              {payment.notes && (
                <div className="payment-notes">
                  <p><strong>Notes:</strong> {payment.notes}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Payments; 