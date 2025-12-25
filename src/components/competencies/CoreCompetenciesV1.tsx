import React from 'react';
import ReactWOW from "react-wow";
import '../../assets/css/core-competencies.css';

interface CoreCompetenciesV1Props {
    sectionClass?: string;
}

const CoreCompetenciesV1: React.FC<CoreCompetenciesV1Props> = ({ sectionClass }) => {
    const competencies = [
        {
            category: "Software Development & Technology",
            icon: "fas fa-code",
            skills: [
                "Full Stack Web Development",
                "Frontend Development (React, Next.js)",
                "Mobile App Development (React Native)",
                "JavaScript, HTML, CSS",
                "UI Component Design & Responsive Layouts",
                "RESTful API Development (Node.js, Express)",
                "Database Design & Integration (MySQL, PostgreSQL, MongoDB)",
                "State Management (Redux)",
                "Version Control (Git, GitHub)",
                "Cloud Deployment (AWS EC2 & S3, Vercel, Netlify)",
                "Application Testing, Debugging & Performance Optimization",
                "Technical Documentation & System Architecture",
                "Payment Gateway & Fintech Integrations"
            ]
        },
        {
            category: "Design & Creative Technology",
            icon: "fas fa-palette",
            skills: [
                "Graphic Design for Digital Media",
                "UI/UX Design & Prototyping",
                "Wireframing & Design Systems",
                "Visual Hierarchy & Layout Design",
                "Branding & Social Media Design",
                "Design-to-Development Handoff",
                "Tools: Figma, Canva, Adobe Photoshop"
            ]
        },
        {
            category: "Photography",
            icon: "fas fa-camera",
            skills: [
                "Portrait Photography",
                "Event Photography",
                "Creative & Lifestyle Photography",
                "Visual Storytelling Through Photography",
                "Image Composition, Framing & Lighting",
                "Photo Editing & Retouching",
                "Photography for Branding & Content Creation"
            ]
        },
        {
            category: "Videography & Video Production",
            icon: "fas fa-video",
            skills: [
                "Videography & Camera Operation",
                "Short-form & Long-form Video Production",
                "Video Editing & Post-Production",
                "Motion Graphics & Visual Effects",
                "Social Media Video Content Creation",
                "Cinematic Storytelling & Transitions",
                "Tools: CapCut, After Effects, Camtasia"
            ]
        },
        {
            category: "Healthcare & Advocacy",
            icon: "fas fa-heart",
            skills: [
                "Peer Navigation & Patient Support",
                "ART Adherence & Viral Load Follow-Up",
                "HIV & Tuberculosis Awareness",
                "Community Health Education",
                "Patient Encounter Tracking (58-week Care Model)",
                "Health Data Documentation & Reporting",
                "Community Engagement & Youth Advocacy"
            ]
        },
        {
            category: "Content Creation & Digital Media",
            icon: "fas fa-bullhorn",
            skills: [
                "Creative Content Strategy",
                "Script Writing & Storyboarding",
                "Educational & Advocacy Content Development",
                "Multimedia Content Production",
                "Social Media Content Planning",
                "Tech & Health-Focused Digital Storytelling"
            ]
        }
    ];

    return (
        <div id="core-competencies" className={`core-competencies-area ${sectionClass || ""}`}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <ReactWOW animation="fadeInUp">
                            <div className="section-header text-center">
                                <div className="section-icon-center">
                                    <i className="fas fa-cogs"></i>
                                </div>
                                <h2 className="section-title">Core Skills & Competencies</h2>
                               
                               <br /> <p className="section-subtitle">
                                    A comprehensive overview of my technical expertise, creative abilities, and professional skills across multiple domains
                                </p>
                                <div className="section-line-center"></div>
                            </div>
                        </ReactWOW>

                        <div className="competencies-grid">
                            {competencies.map((competency, index) => (
                                <ReactWOW key={index} animation="fadeInUp" delay={`${(index + 1) * 200}ms`}>
                                    <div className="competency-card">
                                        <div className="competency-header">
                                            <div className="competency-icon">
                                                <i className={competency.icon}></i>
                                            </div>
                                            <h3 className="competency-title">{competency.category}</h3>
                                        </div>
                                        <div className="competency-skills">
                                            {competency.skills.map((skill, skillIndex) => (
                                                <span key={skillIndex} className="competency-skill">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </ReactWOW>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoreCompetenciesV1;