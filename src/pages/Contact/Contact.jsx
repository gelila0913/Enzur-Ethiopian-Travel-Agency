import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { sendContact } from '../../services/api';
import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle, 
  Send, 
  ChevronDown 
} from 'lucide-react';
import './Contact.css';

const Contact = () => {
  // null shows that currently nothing is shown
  const [activeFaq, setActiveFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleFaq = (index) => {
    // if the FAQ was already opened close it (null) or assign index 
    setActiveFaq(activeFaq === index ? null : index);
  };
  
  const handleSubmit = async (e) => {
    // prevents the default behavior of the form submitting
    // if the app had the login when the user refresh the page the app will force the user to login again 
    e.preventDefault();
    console.log('Form submitted!');
    // this 
    try {
      const response = await sendContact(formData);
      console.log('Response:', response);

      if (response.success) {
        setShowSuccess(true);
        // shows the success message for 3 seconds
        setFormData({ name: '', email: '', message: '' }); 
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error sending message. Please try again.');
    }
  };

  return (
    <div className="contact-page">
      <NavBar />
      
      {/* ===== CONTACT HERO ===== */}
      <section className="page-hero contact-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1 className="page-title">Contact Us</h1>
            <p className="page-subtitle">Get in touch with our travel experts to plan your Ethiopian adventure</p>
          </div>
        </div>
      </section>

      {/* ===== CONTACT INFO SECTION ===== */}
      <section className="section contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="contact-icon"><MapPin size={32} strokeWidth={1.5} /></div>
              <h3>Our Office</h3>
              <p>Bole Road, Addis Ababa<br />Ethiopia</p>
            </div>
            
            <div className="contact-info-card">
              <div className="contact-icon"><Phone size={32} strokeWidth={1.5} /></div>
              <h3>Call Us</h3>
              <p>+251 91 234 5678<br />+251 92 345 6789</p>
            </div>
            
            <div className="contact-info-card">
              <div className="contact-icon"><Mail size={32} strokeWidth={1.5} /></div>
              <h3>Email Us</h3>
              <p>info@enzurethio.com<br />bookings@enzurethio.com</p>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon"><Clock size={32} strokeWidth={1.5} /></div>
              <h3>Office Hours</h3>
              <p>Mon-Fri: 8:30 AM - 5:30 PM<br />Sat: 9:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT FORM SECTION ===== */}
      <section className="section contact-form-section">
        <div className="container">
          <div className="contact-form-wrapper">
            <div className="form-intro">
              <h2>Send us a Message</h2>
              <p>Have questions about our tours? Fill out the form below and we will get back to you within 24 hours.</p>
              
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required 
                  placeholder="Enter your full name" 
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  required 
                  placeholder="Enter your email" 
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  required 
                  placeholder="How can we help?"
                ></textarea>
              </div>
              
              {showSuccess && (
                <div style={{background: 'var(--secondary)', color: '#333', padding: '15px 30px', borderRadius: '8px', textAlign: 'center', fontWeight: '600', marginBottom: '15px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'}}>
                  ✓ Message sent successfully!
                </div>
              )}
              
              <button type="submit" className="btn-primary">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="section faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            {[
              { q: "What is the best time to visit Ethiopia?", a: "The best time to visit Ethiopia is during the dry season from October to June." },
              { q: "Do I need a visa to visit Ethiopia?", a: "Most visitors require a visa. You can obtain an e-visa online or get one on arrival at Bole Airport." },
              { q: "What is included in your tour packages?", a: "Typically, packages include accommodation, transportation, guides, and entrance fees." }
            ].map((item, index) => (
              <div key={index} className={`faq-item ${activeFaq === index ? 'active' : ''}`}>
                <div className="faq-question" onClick={() => toggleFaq(index)}>
                  <h3>{item.q}</h3>
                  {/*if it is open rotate the icon*/}
                  <ChevronDown size={20} className={`faq-icon`} />
                </div>
                {/*the height makes the "a" to be hidden or not */}
                <div className="faq-answer" style={{ maxHeight: activeFaq === index ? '200px' : '0' }}>
                  <p>{item.a}</p>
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

export default Contact;