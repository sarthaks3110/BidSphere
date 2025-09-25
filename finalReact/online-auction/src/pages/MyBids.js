import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './MyBids.css';

const MyBids = () => {
    const { user } = useContext(AuthContext);
    const [bids, setBids] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBids = async () => {
            if (!user) return;
            try {
                const response = await axios.get(`http://localhost:8080/api/bids/user/${user.id}`);
                setBids(response.data);
            } catch (error) {
                console.error('Error fetching bids:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBids();
    }, [user]);

    const hasAuctionEnded = (endTime) => new Date(endTime) < new Date();

    return (
        <div className="my-bids-page">
            <h2>My Bids</h2>
            {loading ? (
                <p>Loading bids...</p>
            ) : bids.length === 0 ? (
                <p>No bids found.</p>
            ) : (
                <div className="bids-container">
                    {bids.map((bid) => {
                        const isEnded = hasAuctionEnded(bid.auctionItem.endTime);
                        
                        // CORRECTED: The only correct way to determine a win is by checking the 'winner' field.
                        const isWinning = isEnded && bid.auctionItem.winner === user.username;

                        return (
                            <div key={bid.id} className={`bid-card ${isWinning ? 'winner' : ''}`}>
                                <h3>{bid.auctionItem.name}</h3>
                                <img src={bid.auctionItem.imageUrl} alt={bid.auctionItem.name} />
                                <p><strong>Bid Amount:</strong> ${bid.amount}</p>
                                <p><strong>Auction End Date:</strong> {new Date(bid.auctionItem.endTime).toLocaleString()}</p>
                                {isEnded ? (
                                    <p className={`status ${isWinning ? 'won' : 'lost'}`}>
                                        {isWinning ? 'You won this auction!' : 'You did not win.'}
                                    </p>
                                ) : (
                                    <p className="status ongoing">Auction is still live</p>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MyBids;