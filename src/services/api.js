import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

// Tours API
export const getTours = async () => {
    const response = await axios.get(`${BASE_URL}/tours`);
    return response.data;
};


// Bookings API
export const createBooking = async (bookingData) => {
    const response = await axios.post(`${BASE_URL}/bookings`, bookingData);
    return response.data;
};

// Contact API
export const sendContact = async (contactData) => {
    const response = await axios.post(`${BASE_URL}/contact`, contactData);
    return response.data;
};

// Receipt retrieval API
export const getReceipt = async (email) => {
    const response = await axios.get(`${BASE_URL}/bookings/receipt?email=${email}`);
    return response.data;
};