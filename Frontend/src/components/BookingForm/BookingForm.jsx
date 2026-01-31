
import React, { useState } from 'react';
import { createBooking } from '../../services/api';
import './BookingForm.css';
// destructuring props

const BookingForm = ({ isOpen, onClose, packageData, onSubmit }) => {

    // when the user write input the 
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });
    /*
    this is used to know whether the info is submitted or not, incase the user click the submit button multiple times then the identicall information*/
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;
        
        setIsSubmitting(true);
        
        try {
            const bookingData = { ...formData, ...packageData };
            console.log('Sending booking data:', bookingData);
            // send the bookingData to the backend
            const response = await createBooking(bookingData);
            console.log('Response:', response);
            
            if (response.success) {
                onSubmit(response.booking);
                setFormData({ name: '', email: '', phone: '' });
                onClose();
            }
        } catch (error) {
            console.error('Full error:', error);
            console.error('Error response:', error.response?.data);
            alert('Booking failed. Please try again.');
        }
        
        setFormData({ name: '', email: '', phone: '' });
        setIsSubmitting(false);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" >
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2>Book {packageData.title}</h2>
                <p>{packageData.destination} - {packageData.price} Birr</p>
                {/*click submit first then the form call for handlesubmit */}
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        required
                    />
                    <input
                        type="tel"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        required
                    />
                    
                    <div className="modal-buttons">
                        <button type="button" onClick={onClose}>Cancel</button>
                        {/*used to prevent double booking and disable used to the button to become unclickable*/}
                        <button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingForm;