import React from 'react';
import './BookingTicket.css';

const BookingTicket = ({ isOpen, onClose, ticketData }) => {
    if (!isOpen || !ticketData) return null;


    return (
        <div className="ticket-overlay" >
            
            <div className="ticket-content" onClick={e => e.stopPropagation()}>
                <div className="ticket-header">
                    <h2>BOOKING CONFIRMATION</h2>
                    <p>Enzur Ethio-Travel Agency</p>
                </div>
                
                <div className="ticket-body">
                    <div className="ticket-row">
                        <span>Package:</span>
                        <strong>{ticketData.title}</strong>
                    </div>
                    <div className="ticket-row">
                        <span>Destination:</span>
                        <strong>{ticketData.destination}</strong>
                    </div>
                    <div className="ticket-row">
                        <span>Customer:</span>
                        <strong>{ticketData.name}</strong>
                    </div>
                    <div className="ticket-row">
                        <span>Email:</span>
                        <strong>{ticketData.email}</strong>
                    </div>
                    <div className="ticket-row">
                        <span>Phone:</span>
                        <strong>{ticketData.phone}</strong>
                    </div>
                    <div className="ticket-row">
                        <span>Duration:</span>
                        <strong>{ticketData.days}</strong>
                    </div>
                    <div className="ticket-row total">
                        <span>Total Amount:</span>
                        <strong>{ticketData.price} Birr</strong>
                    </div>
                </div>
                
                <div className="ticket-footer">
                    <p>Present this ticket for payment</p>
                    <button onClick={onClose} style={{padding: '10px 20px', background: 
                        '#ddd', border: 'none', borderRadius: '5px', cursor: 'pointer'}}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default BookingTicket;