import { useEffect, useState } from 'react';
import shape3 from "/assets/img/shape/3.png"
import shape8 from "/assets/img/shape/8.png"
import team14 from "/assets/img/team/14.jpg"
import team15 from "/assets/img/team/15.jpg"
import team16 from "/assets/img/team/16.jpg"
import team17 from "/assets/img/team/17.jpg"
import about1 from "/assets/img/about/1.jpg"
import about2 from "/assets/img/about/2.jpg"
import CountUp from 'react-countup';
import ModalVideo from 'react-modal-video';
import { Link } from "react-router-dom";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProfessionalSummary from './ProfessionalSummary';
gsap.registerPlugin(ScrollTrigger);

const AboutV1 = () => {

    // Modal Video
    const [isOpen, setOpen] = useState(false);

    // Scroll Animation 
    useEffect(() => {
        const upDown_Scroll = document.querySelector(".upDownScrol");

        if (upDown_Scroll) {
            gsap.set(upDown_Scroll, { yPercent: 105 });

            const scrollAnimation = gsap.to(upDown_Scroll, {
                yPercent: -105,
                ease: "none",
                scrollTrigger: {
                    trigger: upDown_Scroll,
                    end: "bottom center",
                    scrub: 1,
                },
            });

            // Cleanup function to kill the animation on unmount
            return () => {
                scrollAnimation.kill();
                const scrollTriggers = ScrollTrigger.getAll();
                scrollTriggers.forEach((trigger) => trigger.kill());
            };
        }
    }, []);

    return (
        <>
            <div id="about" className="about-style-one-area bg-gray default-padding">
                <div className="shape-style-one">
                    <img src={shape3} alt="Image Not Found" />
                    <img className="upDownScrol" src={shape8} alt="Image Not Found" />
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5">
                            <div className="fun-fact-style-one-items">
                                <div className="fun-fact">
                                    <div className="counter">
                                        <div className="timer"> <CountUp end={4} enableScrollSpy={true} /></div>
                                        <div className="operator">+</div>
                                    </div>
                                    <span className="medium">Years of Experience</span>
                                </div>
                                <div className="fun-fact">
                                    <div className="counter">
                                        <div className="timer"><CountUp end={25} enableScrollSpy={true} /></div>
                                        <div className="operator">+</div>
                                    </div>
                                    <span className="medium">Projects Completed</span>
                                </div>
                            </div>
                            <div className="clieents-list mt-40">
                                <div className="d-flex">
                                    <div className="thumb">
                                        <img src={team14} alt="Image Not Found" />
                                        <img src={team15} alt="Image Not Found" />
                                        <img src={team16} alt="Image Not Found" />
                                        <img src={team17} alt="Image Not Found" />
                                    </div>
                                    <div className="info">
                                        <h5>Healthcare & Community Impact</h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 pl-80 pl-md-15 pl-xs-15">
                            <div className="about-style-one-info">
                                <p>
                                    I'm Sadiq Baba Idris, a multidisciplinary Full Stack Developer and Creative Professional who uniquely bridges technology, creativity, and social impact. With over 4+ years of experience in software development and an expanding creative practice from 2025, I combine engineering precision with design thinking to create functional, visually compelling, and human-centered digital solutions.
                                </p>
                                <p>
                                    My expertise spans web and mobile development (React, Next.js, React Native), UI/UX design, graphic design, photography, videography, and content creation. I leverage modern tools like Figma, Photoshop, CapCut, After Effects, and cutting-edge web frameworks. My approach emphasizes clarity, usability, performance, and emotional connection.
                                </p>
                                <p>
                                    Beyond technology, I'm deeply committed to healthcare advocacy and youth-focused community initiatives, particularly supporting HIV-positive adolescents and adults through the Voice of Adolescents community I founded and lead.
                                </p>
                                <Link className="btn-style-regular btn-border" to="/resume" ><span>View Resume</span> <i className="fas fa-arrow-right" /></Link>
                            </div>
                        </div>
                    </div>
                    <div className="about-style-one-bottom-info mt-50">
                        <div className="row">
                            <div className="col-lg-8 pr-60 pr-md-15 pr-xs-15">
                                <div className="img-container">
                                    <img src={about1} alt="Image Not Found" />
                                    <Link to="#" className="popup-youtube video-play-button" onClick={() => setOpen(true)} >
                                        <i className="fas fa-play" />
                                        <div className="effect" />
                                    </Link>
                                    <ModalVideo channel='youtube' isOpen={isOpen} videoId="aTC_RNYtEb0" onClose={() => setOpen(false)} />
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <img src={about2} alt="Image Not Found" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AboutV1;