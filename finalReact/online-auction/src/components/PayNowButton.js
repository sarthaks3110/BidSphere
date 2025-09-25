import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './PayNowButton.css';

const PayNowButton = ({ auction }) => {
  const { user } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState('');

  if (!auction) {
    return null; // No auction passed, don't render anything
  }

  const handlePayNow = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setCardNumber('');
    setExpiry('');
    setCvv('');
    setMessage('');
  };

  const handlePayment = async () => {
    if (!user) {
      setMessage("User not logged in.");
      return;
    }

    setIsProcessing(true);
    setMessage('Processing payment...');

    try {
      // Step 1: Create payment
      const createResponse = await axios.post('http://localhost:8080/api/payments/create', {
        amount: auction.amount,
        userId: user.id,
        auctionItemId: auction.id
      });

      const paymentId = createResponse.data.id;

      // Step 2: Process payment
      await axios.post(`http://localhost:8080/api/payments/${paymentId}/process`);

      setMessage('Payment successful!');
    } catch (error) {
      console.error('Payment error:', error);
      setMessage('Payment failed. Try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <button className="pay-now-button" onClick={handlePayNow}>
        Pay Now
      </button>

      {showModal && (
        <div className="payment-modal-overlay">
          <div className="payment-modal">
            <h2>Enter Payment Details</h2>

            <input
              type="text"
              placeholder="Card Number"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Expiry (MM/YY)"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="CVV"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              required
            />

            <div className="payment-modal-buttons">
              <button onClick={handlePayment} disabled={isProcessing}>
                {isProcessing ? 'Processing...' : 'Submit Payment'}
              </button>
              <button onClick={handleCloseModal} disabled={isProcessing}>
                Cancel
              </button>
            </div>

            {message && <p className="payment-message">{message}</p>}
          </div>
        </div>
      )}
    </>
  );
};

export default PayNowButton;
