import React, { useState } from 'react';
import { getReceipt } from '../../services/api';
import BookingTicket from '../BookingTicket/BookingTicket';
import './ReceiptRetrieval.css';

const ReceiptRetrieval = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [showTicket, setShowTicket] = useState(false);
    const [ticketData, setTicketData] = useState(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await getReceipt(email);
            if (response.success) {
                setTicketData(response.booking);
                setShowTicket(true);
            }
        } catch (error) {
            setError('No booking found for this email');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="receipt-container">
            <h3 className="receipt-title">Retrieve Your Receipt</h3>
            <form onSubmit={handleSubmit} className="receipt-form">
                <div className="receipt-input-group">
                    <label className="receipt-label">Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="receipt-input"
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={loading}
                    className="receipt-button"
                >
                    {loading ? 'Searching...' : 'Get Receipt'}
                </button>
            </form>
            
            {error && (
                <div className="receipt-error">
                    {error}
                </div>
            )}

            <BookingTicket
                isOpen={showTicket}
                onClose={() => setShowTicket(false)}
                ticketData={ticketData}
            />
        </div>
    );
};

export default ReceiptRetrieval;