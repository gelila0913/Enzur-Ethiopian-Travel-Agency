import React, { useState, useEffect } from "react";
import { getTours } from '../../services/api';
// 1. Import Lucide Icons
import { 
  Compass, 
  CalendarCheck, 
  Clock, 
  Mountain, 
  User, 
  Calendar as CalendarIcon 
} from "lucide-react";

import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import "./Home.css";
//importing images
import heroBg from "../../assets/images/hero-bg.jpg";
import mekeleImg from "../../assets/images/mekele.jpg";
import gonderImg from "../../assets/images/gonder.jpg";
import wenchiImg from "../../assets/images/Wenchi.jpg";
import arbaminchImg from "../../assets/images/Arbaminch.jpg";
import hawassaImg from "../../assets/images/Hawassa.jpg";
import ziwayImg from "../../assets/images/ziway.jpg";
import hawassaImg1 from "../../assets/images/hawassa1.jpg";
import wenchiImg1 from "../../assets/images/Wenchi3.jpg";
import gonderImg1 from "../../assets/images/gonder4.jpg";

const Home = () => {
    const [destinations, setDestinations] = useState([]);

    // Load destinations from backend when component mounts
    useEffect(() => {
        const loadDestinations = async () => {
            try {
                const response = await getTours();
                console.log('Loaded destinations from backend:', response);
                // Update destinations with backend data (without images since backend doesn't have them)
                const backendDestinations = response.map(dest => ({
                    ...dest,
                    img: getImageForDestination(dest.id) // Get image based on destination id
                }));
                setDestinations(backendDestinations);
            } catch (error) {
                console.error('Error loading destinations:', error);
                // Fallback destinations if API fails - show all destinations
                setDestinations([
                    { id: 'mekele', title: 'Mekele, Tigray', img: mekeleImg, tag: 'Historical', desc: 'Discover rich history, ancient rock churches, and vibrant markets.', days: '3-5 Days', type: 'Cultural' },
                    { id: 'gonder', title: 'Gondar, Amhara', img: gonderImg, tag: 'UNESCO', desc: 'Explore the "Camelot of Africa" with magnificent castles.', days: '2-4 Days', type: 'Architecture' },
                    { id: 'wenchi', title: 'Wenchi Crater Lake', img: wenchiImg, tag: 'Nature', desc: "Hike around Ethiopia's most beautiful crater lake.", days: '1-2 Days', type: 'Hiking' },
                    { id: 'arbaminch', title: 'Arba Minch', img: arbaminchImg, tag: 'Scenic', desc: 'Marvel at the twin lakes and the natural Bridge of God.', days: '2-3 Days', type: 'Nature' },
                    { id: 'hawassa', title: 'Hawassa, Sidama', img: hawassaImg, tag: 'Lakeside', desc: 'Enjoy the vibrant fish market and stunning lake sunsets.', days: '2-3 Days', type: 'Relaxation' },
                    { id: 'ziway', title: 'Lake Ziway, Oromia', img: ziwayImg, tag: 'Wildlife', desc: 'Famous for bird watching and hippopotamus sightings.', days: '1-2 Days', type: 'Nature' }
                ]);
            }
        };
        loadDestinations();
    }, []);

    // Helper function to get images for destinations
    const getImageForDestination = (id) => {
        const imageMap = {
            'mekele': mekeleImg,
            'gonder': gonderImg,
            'wenchi': wenchiImg,
            'arbaminch': arbaminchImg,
            'hawassa': hawassaImg,
            'ziway': ziwayImg
        };
        return imageMap[id] || mekeleImg;
    };

    return (
        <div className="home-page">
            <NavBar />
            
            <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h2 className="hero-title">Experience the Majesty of Ethiopia</h2>
                        <p className="hero-subtitle">From historic Gondar castles to stunning Wenchi crater lakes authentic adventures await!</p>
                        <div className="hero-buttons">
                            <a href="#tour" className="btn-primary">
                                <Compass size={20} strokeWidth={2} /> Explore Tours
                            </a>
                            <a href="/packages" className="btn-secondary">
                                <CalendarCheck size={20} strokeWidth={2} /> Book Now
                            </a>
                        </div>
                    </div>
                </div>
            </section> 
                
            <section className="section destinations" id="tour">
                <div className="container">
                    <h2 className="section-title">Popular Ethiopian Destinations</h2>
                    <p className="section-subtitle">Explore our most requested tour locations across Ethiopia</p>
                    
                    <div className="destinations-grid">
                        {destinations.map((loc) => (
                            <div className="destination-card" key={loc.id}>
                                <div className="card-image">
                                    <img src={loc.img} alt={loc.title} />
                                    <div className="card-overlay"><span className="tag">{loc.tag}</span></div>
                                </div>
                                <div className="card-content">
                                    <h3>{loc.title}</h3>
                                    <p>{loc.desc}</p>
                                    <div className="card-features">
                                        <span><Clock size={16} /> {loc.days}</span>
                                        <span><Mountain size={16} /> {loc.type}</span>
                                    </div>
                                    <a href={`/packages#${loc.id}`} className="btn-small">View Packages</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section stories">
                <div className="container">
                    <h2 className="section-title">Travel Stories</h2>
                    <div className="stories-grid">
                        {[
                            {
                                id: 1,
                                user: "Daniel",
                                date: "March 15, 2024",
                                title: "Journey to Gondar: The Royal City",
                                img: gonderImg1,
                                desc: "Our adventure through the historic castles of Gondar was nothing short of magical..."
                            },
                            {
                                id: 2,
                                user: "Sarah",
                                date: "February 28, 2024",
                                title: "Hiking Wenchi Crater Lake",
                                img: wenchiImg1,
                                desc: "A breathtaking hike around Ethiopia's most beautiful crater lake with panoramic views..."
                            },
                            {
                                id: 3,
                                user: "Saron",
                                date: "March 20, 2025",
                                title: "Hawassa Lakeside Life",
                                img: hawassaImg1,
                                desc: "Watching the sunrise over Lake Hawassa while surrounded by Marabou storks was unforgettable..."
                            }
                        ].map((story) => (
                            <div className="story-card" key={story.id}>
                                <div className="story-media">
                                    <img src={story.img} alt={story.title} />
                                </div>
                                <div className="story-content">
                                    <div className="story-meta">
                                        <span><User size={14} /> {story.user}</span>
                                        <span><CalendarIcon size={14} /> {story.date}</span>
                                    </div>
                                    <h3>{story.title}</h3>
                                    <p>{story.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;