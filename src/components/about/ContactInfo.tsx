const ContactInfo = () => {
    return (
        <div className="contact-info-section mt-40">
            <div className="row">
                <div className="col-lg-6">
                    <div className="contact-info-item">
                        <div className="icon">
                            <i className="fas fa-envelope"></i>
                        </div>
                        <div className="info">
                            <h6>Email</h6>
                            <a href="mailto:ssirdeeq@gmail.com">ssirdeeq@gmail.com</a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="contact-info-item">
                        <div className="icon">
                            <i className="fas fa-phone"></i>
                        </div>
                        <div className="info">
                            <h6>Phone</h6>
                            <a href="tel:+2348027999992">+234 802 799 9992</a>
                            <br />
                            <a href="tel:+2348161781643">+234 816 178 1643</a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 mt-20">
                    <div className="contact-info-item">
                        <div className="icon">
                            <i className="fas fa-map-marker-alt"></i>
                        </div>
                        <div className="info">
                            <h6>Location</h6>
                            <span>Kano, Nigeria</span>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 mt-20">
                    <div className="contact-info-item">
                        <div className="icon">
                            <i className="fab fa-linkedin"></i>
                        </div>
                        <div className="info">
                            <h6>LinkedIn</h6>
                            <a href="https://linkedin.com/in/sirdeeq-sirdurx-26683822b" target="_blank" rel="noopener noreferrer">
                                sirdeeq-sirdurx-26683822b
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;