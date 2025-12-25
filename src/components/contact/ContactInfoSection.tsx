import '../../assets/css/contact-info-section.css';

const ContactInfoSection = () => {
    return (
        <div className="contact-info-section">
            <div className="contact-info-header">
                <h3 className="contact-info-title">Connect With Me</h3>
                <p className="contact-info-subtitle">
                    Multiple ways to reach out and stay connected
                </p>
            </div>
            
            <div className="contact-info-grid">
                <div className="contact-info-card">
                    <div className="contact-card-icon">
                        <i className="fas fa-envelope"></i>
                    </div>
                    <div className="contact-card-content">
                        <h4>Email</h4>
                        <a href="mailto:ssirdeeq@gmail.com" className="contact-link">
                            ssirdeeq@gmail.com
                        </a>
                    </div>
                </div>

                <div className="contact-info-card">
                    <div className="contact-card-icon">
                        <i className="fas fa-phone"></i>
                    </div>
                    <div className="contact-card-content">
                        <h4>Phone</h4>
                        <a href="tel:+2348027999992" className="contact-link">
                            +234 802 799 9992
                        </a>
                    </div>
                </div>

                <div className="contact-info-card">
                    <div className="contact-card-icon">
                        <i className="fab fa-linkedin"></i>
                    </div>
                    <div className="contact-card-content">
                        <h4>LinkedIn</h4>
                        <a 
                            href="https://linkedin.com/in/sirdeeq-sirdurx-26683822b" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="contact-link"
                        >
                            Connect
                        </a>
                    </div>
                </div>

                <div className="contact-info-card">
                    <div className="contact-card-icon">
                        <i className="fab fa-github"></i>
                    </div>
                    <div className="contact-card-content">
                        <h4>GitHub</h4>
                        <a 
                            href="https://github.com/Sirdeeq" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="contact-link"
                        >
                            View Projects
                        </a>
                    </div>
                </div>

                <div className="contact-info-card">
                    <div className="contact-card-icon">
                        <i className="fab fa-whatsapp"></i>
                    </div>
                    <div className="contact-card-content">
                        <h4>WhatsApp</h4>
                        <a 
                            href="https://wa.me/2348027999992" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="contact-link"
                        >
                            Chat Now
                        </a>
                    </div>
                </div>

                <div className="contact-info-card">
                    <div className="contact-card-icon">
                        <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div className="contact-card-content">
                        <h4>Location</h4>
                        <span className="contact-text">Kano, Nigeria</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfoSection;