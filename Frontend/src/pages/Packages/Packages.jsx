import React, { useState } from 'react';
import axios from 'axios';
import './Packages.css';
import NavBar from '../../components/NavBar/NavBar';
import Footer from '../../components/Footer/Footer';
import BookingForm from '../../components/BookingForm/BookingForm';
import BookingTicket from '../../components/BookingTicket/BookingTicket';
import ReceiptRetrieval from '../../components/ReceiptRetrieval/ReceiptRetrieval';
import { Clock, CheckCircle, Star } from 'lucide-react';

const tourData = [
    {
        id: "mekele",
        name: "Mekele",
        subtitle: "Explore the historical and cultural wonders of Tigray's capital city",
        packages: [
            { title: "Mekele Cultural Discovery", price: "50,000", days: "4 Days", rating: "4.8" },
            { title: "Tigray Heritage Tour", price: "60,000", days: "6 Days", rating: "4.9" }
        ]
    },
    {
        id: "gonder",
        name: "Gondar",
        subtitle: "Experience the royal castles and imperial history of Ethiopia's Camelot",
        packages: [
            { title: "Gondar Castle Experience", price: "15,500", days: "3 Days", rating: "4.9" },
            { title: "Historic Gondar & Simien", price: "19,800", days: "5 Days", rating: "4.7" }
        ]
    },
    {
        id: "wenchi",
        name: "Wenchi",
        subtitle: "Hike around Ethiopia's most beautiful crater lake with stunning views",
        packages: [
            { title: "Wenchi Crater Lake Hike", price: "23,200", days: "2 Days", rating: "4.6" },
            { title: "Wenchi Day Adventure", price: "21,800", days: "1 Day", rating: "4.5" }
        ]
    },
    {
        id: "arbaminch",
        name: "Arba Minch",
        subtitle: "Gateway to Nechisar National Park with wildlife and stunning landscapes",
        packages: [
            { title: "Arba Minch Safari", price: "28,900", days: "4 Days", rating: "5.0" },
            { title: "Southern Ethiopia Explorer", price: "25,500", days: "7 Days", rating: "4.8" }
        ]
    },
    {
        id: "hawassa",
        name: "Hawassa",
        subtitle: "Relax by the lakeside, visit the fish market, and enjoy the Rift Valley breeze",
        packages: [
            { title: "Hawassa Lakesi de Retreat", price: "12,000", days: "3 Days", rating: "4.7" },
            { title: "Fish Market & Bird Watching", price: "15,500", days: "1 Day", rating: "4.6" }
        ]
    },
    {
        id: "ziway",
        name: "Ziway",
        subtitle: "Explore island monasteries and a sanctuary for exotic bird species",
        packages: [
            { title: "Ziway Island Expedition", price: "17,500", days: "2 Days", rating: "4.5" },
            { title: "Bird Sanctuary Boat Tour", price: "14,000", days: "1 Day", rating: "4.8" }
        ]
    }
];

const PackageCard = ({ title, price, days, rating, destination, onBook }) => {
    const handleBooking = () => {
        onBook({ title, price, days, destination });
    };

    return (
        <div className="package-card">
            <div className="package-header">
                <h3>{title}</h3>
                <div className="package-price">{price} Birr<span> / person</span></div>
            </div>
            <div className="package-body">
                <ul className="package-details">
                    <li><Clock size={16} /> {days}</li>
                    <li><CheckCircle size={16} /> Professional guide</li>
                    <li><CheckCircle size={16} /> Accommodation included</li>
                </ul>
                <div className="package-rating">
                    <Star size={16} fill="currentColor" /> <span>{rating}</span>
                </div>
            </div>
            <div className="package-footer">
                <button className="btn-outline" onClick={handleBooking}>
                    Book Now
                </button>
            </div>
        </div>
    );
};

const Packages = () => {
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [showTicket, setShowTicket] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [ticketData, setTicketData] = useState(null);

    const handleBookClick = (packageData) => {
        setSelectedPackage(packageData);
        setShowBookingForm(true);
    };

    const handleBookingSubmit = (bookingData) => {
        setTicketData(bookingData);
        setShowBookingForm(false);
        setShowTicket(true);
    };
    return (
        <div className="packages-page">
            <NavBar />

            {/* HERO SECTION */}
            <header className="destinations-hero">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="page-title">Tour Packages</h1>
                        <p className="page-subtitle">Authentic Ethiopian Adventures Await</p>
                    </div>
                </div>
            </header>

            {/* RECEIPT RETRIEVAL */}
            <section style={{padding: '40px 0', background: '#f9f9f9'}}>
                <div className="container">
                    <ReceiptRetrieval />
                </div>
            </section>

            {/* QUICK NAV */}
            <nav className="quick-nav-section">
                <div className="container">
                    <div className="destinations-nav">
                        <h3>Jump to Destination:</h3>
                        <div className="destinations-links">
                            {tourData.map(dest => (
                                <a key={dest.id} href={`#${dest.id}`}>{dest.name}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>

            {/* DYNAMIC DESTINATION SECTIONS */}
            <main>
                {tourData.map((dest) => (
                    <section key={dest.id} id={dest.id} className="destination-section">
                        <div className="container">
                            <div className="destination-header">
                                <h2>{dest.name} Tour Packages</h2>
                                <p>{dest.subtitle}</p>
                            </div>
                            
                            <div className="packages-grid">
                                {dest.packages.map((pkg, index) => (
                                    <PackageCard 
                                        key={index} 
                                        {...pkg} 
                                        destination={dest.name}
                                        onBook={handleBookClick}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>
                ))}
            </main>

            <Footer />
            
            <BookingForm
                isOpen={showBookingForm}
                onClose={() => setShowBookingForm(false)}
                packageData={selectedPackage}
                onSubmit={handleBookingSubmit}
            />
            
            <BookingTicket
                isOpen={showTicket}
                onClose={() => setShowTicket(false)}
                ticketData={ticketData}
            />
        </div>
    );
};

export default Packages;