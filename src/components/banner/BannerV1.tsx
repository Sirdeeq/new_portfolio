import { Link } from 'react-router-dom';
import SocialShareV1 from '../social/SocialShareV1';
import illustration1 from "/assets/img/illustration/1.png";
import shape1 from "/assets/img/shape/1.png"
import shape3 from "/assets/img/shape/3.png"
import { ReactTyped } from 'react-typed';

const BannerV1 = () => {

    const textLines = [
        '<b className="">Full Stack Developer</b>',
        '<b className="">Creative Technologist</b>',
        '<b className="">Designer & Photographer</b>',
        '<b className="">Healthcare Advocate</b>',
        '<b className="">Videographer</b>'
    ]

    return (
        <>
            <div className="banner-style-one-area bg-gray">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-12">
                            <div className="banner-style-one-items">
                                <div className="info">
                                    <h1>I👋 am Sadiq Baba Idris </h1>
                                    <h2>
                                        <span className="header-caption" id="page-top">
                                            <span className="cd-headline clip is-full-width">
                                                <span className="cd-words-wrapper">
                                                    <ReactTyped
                                                        strings={textLines} typeSpeed={35} backSpeed={35} backDelay={2000} loop>
                                                    </ReactTyped>
                                                </span>
                                            </span>
                                        </span>
                                    </h2>
                                    <p>
                                        Hi, I'm Sadiq Baba Idris (also known as Khalifa or Sirdurx), a multidisciplinary Full Stack Developer and Creative Professional based in Kano, Nigeria. I bridge technology, creativity, and social impact with 4+ years in software development and expanding expertise in design, photography, videography, and healthcare advocacy. My work uniquely combines engineering precision with design thinking to build functional, visually compelling, and human-centered digital solutions.
                                    </p>
                                    <div className="flex-social mt-40">
                                        <div className="button">
                                            <Link className="btn-style-regular" to="/contact"><span>Hire Me Now</span> <i className="fas fa-arrow-right" /></Link>
                                        </div>
                                        <ul className="social-info">
                                            <SocialShareV1 />
                                        </ul>
                                    </div>
                                </div>
                                <div className="thumb">
                                    <img src={illustration1} alt="Sadiq Baba Idris - Full Stack Developer" />
                                    <img src={shape1} alt="Design Element" />
                                    <img src={shape3} alt="Design Element" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BannerV1;