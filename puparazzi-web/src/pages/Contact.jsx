import SectionHeader from '../components/SectionHeader';
import AnimatedIcon from '../components/AnimatedIcon';
import './Contact.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your enquiry! We will get back to you shortly.');
    };

    return (
        <div className="page-content container">
            <SectionHeader title="Contact Us" subtitle="We'd love to hear from you" centered />

            <div className="contact-container">
                <div className="contact-info">
                    <div className="info-card">
                        <h3>Get in Touch</h3>
                        <p>Have questions about a specific puppy? Want to know more about our breeders? Reach out!</p>

                        <div className="contact-methods">
                            <div className="method">
                                <span className="icon">
                                    <AnimatedIcon icon="rsvfayfn" size={32} />
                                </span>
                                <div>
                                    <h4>Phone</h4>
                                    <p>+254 745 037207</p>
                                </div>
                            </div>
                            <div className="method">
                                <span className="icon">
                                    <AnimatedIcon icon="tkgyrmwc" size={32} />
                                </span>
                                <div>
                                    <h4>Email</h4>
                                    <p>hello@puparazzipets.com</p>
                                </div>
                            </div>
                            <div className="method">
                                <span className="icon">
                                    <AnimatedIcon icon="surcxhka" size={32} />
                                </span>
                                <div>
                                    <h4>Location</h4>
                                    <p>Kisumu, Kenya</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="#"><AnimatedIcon icon="ewswvzmw" size={40} colors={{ primary: "#ffffff", secondary: "#FDFBF7" }} /></a>
                            <a href="#"><AnimatedIcon icon="ynayazze" size={40} colors={{ primary: "#ffffff", secondary: "#FDFBF7" }} /></a>
                            <a href="#"><AnimatedIcon icon="qfwytnhb" size={40} colors={{ primary: "#ffffff", secondary: "#FDFBF7" }} /></a>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container">
                    <h3>Enquire Now</h3>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input type="text" id="name" placeholder="John Doe" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input type="tel" id="phone" placeholder="+254..." required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="breed">Breed of Interest</label>
                            <select id="breed">
                                <option value="">Select a breed...</option>
                                <option value="German Shepherd">German Shepherd</option>
                                <option value="Husky">Husky</option>
                                <option value="Rottweiler">Rottweiler</option>
                                <option value="Bulldog">Bulldog</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows="4" placeholder="Tell us what you are looking for..." required></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
