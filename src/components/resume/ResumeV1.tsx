import React from 'react';
import ReactWOW from "react-wow";
import '../../assets/css/modern-resume.css';

interface ResumeV1Props {
    sectionClass?: string;
}

const ResumeV1: React.FC<ResumeV1Props> = ({ sectionClass }) => {
    return (
        <div id="resume" className={`modern-resume-area ${sectionClass || ""}`}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="modern-resume-wrapper">
                            
                            {/* Technology & Software Engineering Experience */}
                            <div className="resume-section">
                                <ReactWOW animation="fadeInUp">
                                    <div className="section-header">
                                        <div className="section-icon">
                                            <i className="fas fa-code"></i>
                                        </div>
                                        <h2 className="section-title">Technology & Software Engineering Experience</h2>
                                        <div className="section-line"></div>
                                    </div>
                                </ReactWOW>

                                <div className="timeline-container">
                                    <ReactWOW animation="fadeInUp" delay="200ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Full Stack Developer</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Di Innovation Hub</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Kano, Nigeria
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        January 2022 – Present
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Designed, developed, and maintained responsive web applications using HTML, CSS, JavaScript, React, and Next.js. Built scalable, modern user interfaces styled with Tailwind CSS, Bootstrap, Material UI, and Reactstrap. Developed RESTful APIs using Express.js, integrated with MySQL databases. Optimized application performance through testing, debugging, and refactoring.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag">React</span>
                                                    <span className="skill-tag">Next.js</span>
                                                    <span className="skill-tag">Express.js</span>
                                                    <span className="skill-tag">MySQL</span>
                                                    <span className="skill-tag">Tailwind CSS</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    <ReactWOW animation="fadeInUp" delay="400ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Lead Developer - Aky Mobile App</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Cross-Platform Development</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Remote
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2025 – Present
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Leading development of a React Native mobile application for Android and iOS. Integrated Redux for state management and TailwindCSS for consistent UI styling. Implemented dashboards, media/audio player features, and 58-week healthcare tracking systems. Oversaw architecture, feature planning, and scalability.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag">React Native</span>
                                                    <span className="skill-tag">Redux</span>
                                                    <span className="skill-tag">Healthcare Tech</span>
                                                    <span className="skill-tag">Mobile Development</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    <ReactWOW animation="fadeInUp" delay="600ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Founder & Developer - Paylob</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Payment Gateway Platform</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Nigeria
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2024
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Founded and developed Paylob, a secure and scalable payment gateway platform. Designed end-to-end UI/UX flows, transaction logic, and backend integrations. Focused on security, usability, and seamless digital payments.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag">Fintech</span>
                                                    <span className="skill-tag">Payment Systems</span>
                                                    <span className="skill-tag">UI/UX Design</span>
                                                    <span className="skill-tag">Security</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    <ReactWOW animation="fadeInUp" delay="800ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Full Stack Developer</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Brainstorm IT Solutions</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Kano, Nigeria
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        June 2021 – December 2021
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Contributed to the development of scalable web applications using React and Express. Implemented responsive UI layouts with Tailwind CSS and Material UI. Integrated backend services with relational databases. Participated in testing and deployment cycles to ensure stable releases.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag">React</span>
                                                    <span className="skill-tag">Express</span>
                                                    <span className="skill-tag">Material UI</span>
                                                    <span className="skill-tag">Database Integration</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    <ReactWOW animation="fadeInUp" delay="1000ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Part-Time Developer</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Startup & Contract Projects</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Remote / Kano
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2022 – Present
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Delivered custom software solutions for startups and organizations. Collaborated with Elite Edu Tech to build digital education platforms, dashboards, and learning tools. Worked on projects across real estate, fintech, organizational systems, and media platforms.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag">Custom Solutions</span>
                                                    <span className="skill-tag">Education Tech</span>
                                                    <span className="skill-tag">Real Estate</span>
                                                    <span className="skill-tag">Media Platforms</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>
                                </div>
                            </div>

                            {/* Creative, Design & Media Experience */}
                            <div className="resume-section">
                                <ReactWOW animation="fadeInUp">
                                    <div className="section-header">
                                        <div className="section-icon">
                                            <i className="fas fa-palette"></i>
                                        </div>
                                        <h2 className="section-title">Creative, Design & Media Experience</h2>
                                        <div className="section-line"></div>
                                    </div>
                                </ReactWOW>

                                <div className="timeline-container">
                                    <ReactWOW animation="fadeInUp" delay="200ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Creative & Media Expansion</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Design, Photography & Videography</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Nigeria
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2025 – Present
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Formally expanded professional focus into creative design and digital media. Specializing in graphic design for social media, branding assets, presentations, and marketing visuals. UI/UX design including wireframing, prototyping, and interface design. Photography for portraits, events, and creative lifestyle shots. Videography and video editing for social media content, educational videos, and advocacy storytelling.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag achievement-tag">Graphic Design</span>
                                                    <span className="skill-tag achievement-tag">UI/UX Design</span>
                                                    <span className="skill-tag achievement-tag">Photography</span>
                                                    <span className="skill-tag achievement-tag">Videography</span>
                                                    <span className="skill-tag achievement-tag">Content Creation</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    <ReactWOW animation="fadeInUp" delay="400ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Content Creation & Digital Media</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Multi-Platform Content Strategy</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Remote
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2025 – Present
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Produces digital content combining technology, creativity, and social impact. Content areas include tech education, creative process documentation, health advocacy, and youth empowerment. Experienced in scripting, visual planning, editing, and platform optimization using CapCut, After Effects, and Camtasia.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag achievement-tag">CapCut</span>
                                                    <span className="skill-tag achievement-tag">After Effects</span>
                                                    <span className="skill-tag achievement-tag">Camtasia</span>
                                                    <span className="skill-tag achievement-tag">Content Strategy</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>
                                </div>
                            </div>

                            {/* Healthcare & Advocacy Experience */}
                            <div className="resume-section">
                                <ReactWOW animation="fadeInUp">
                                    <div className="section-header">
                                        <div className="section-icon">
                                            <i className="fas fa-heart"></i>
                                        </div>
                                        <h2 className="section-title">Healthcare & Advocacy Experience</h2>
                                        <div className="section-line"></div>
                                    </div>
                                </ReactWOW>

                                <div className="timeline-container">
                                    <ReactWOW animation="fadeInUp" delay="200ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Peer Navigator</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">iCare Plus Project</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Kano, Nigeria
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2024
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Supported adolescents and key populations on ART adherence, viral load testing, and clinical follow-ups. Assisted with counseling, encounter documentation, and 58-week patient tracking. Designed a custom React-based patient management system for reminders and monitoring.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag healthcare-tag">Patient Management</span>
                                                    <span className="skill-tag healthcare-tag">ART Adherence</span>
                                                    <span className="skill-tag healthcare-tag">Healthcare Tech</span>
                                                    <span className="skill-tag healthcare-tag">Community Support</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    <ReactWOW animation="fadeInUp" delay="400ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Community Lead - Voice of Adolescents</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Youth-Centered Support Community</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Nigeria
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2023 – Present
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Founded and managed a youth-centered support community. Led initiatives for HIV-positive adolescents, adults, mentorship, skills training, and advocacy. Coordinated digital platforms and communication tools for community engagement and support.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag healthcare-tag">Community Leadership</span>
                                                    <span className="skill-tag healthcare-tag">Youth Advocacy</span>
                                                    <span className="skill-tag healthcare-tag">Mentorship</span>
                                                    <span className="skill-tag healthcare-tag">Digital Platforms</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>

                                    <ReactWOW animation="fadeInUp" delay="600ms">
                                        <div className="timeline-item">
                                            <div className="timeline-dot">
                                                <div className="dot-inner"></div>
                                            </div>
                                            <div className="timeline-content">
                                                <div className="content-header">
                                                    <div className="title-section">
                                                        <h4 className="position-title">Tuberculosis Training & Awareness</h4>
                                                        <div className="company-info">
                                                            <span className="company-name">Global Fund, NTBLCP, and IHVN</span>
                                                            <span className="location">
                                                                <i className="fas fa-map-marker-alt"></i>
                                                                Kano, Nigeria
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="period-badge">
                                                        <i className="fas fa-calendar-alt"></i>
                                                        2023
                                                    </div>
                                                </div>
                                                <p className="description">
                                                    Trained on TB prevention, diagnosis, and treatment in collaboration with Global Fund, NTBLCP, and IHVN. Participated in community-led monitoring and youth-focused TB awareness campaigns to improve health outcomes in the community.
                                                </p>
                                                <div className="skills-tags">
                                                    <span className="skill-tag healthcare-tag">TB Prevention</span>
                                                    <span className="skill-tag healthcare-tag">Health Education</span>
                                                    <span className="skill-tag healthcare-tag">Community Monitoring</span>
                                                    <span className="skill-tag healthcare-tag">Awareness Campaigns</span>
                                                </div>
                                            </div>
                                        </div>
                                    </ReactWOW>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeV1;