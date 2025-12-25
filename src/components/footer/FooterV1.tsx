import { Link } from "react-router-dom";
import { Link as ScrollLink } from 'react-scroll';
import logo from "/assets/img/logo.png"
import logoLight from "/assets/img/logo-light-2.png"
import { useTheme } from "../../hooks/useTheme";

const FooterV1 = () => {
    const { actualTheme } = useTheme();
    
    return (
        <>
            <footer className="default-padding bg-cover" style={{ backgroundImage: 'url(assets/img/shape/1.jpg)' }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 offset-lg-2">
                            <div className="footer-items text-center">
                                <Link to={actualTheme === 'dark' ? '/home-dark' : '/'} className="footer-logot">
                                    <img src={actualTheme === 'dark' ? logoLight : logo} alt="Logo" />
                                </Link>
                                <ul className="foter-menu">
                                    <li>
                                        <Link to={actualTheme === 'dark' ? '/home-dark' : '/'}>Home</Link>
                                    </li>
                                    <li>
                                        <ScrollLink className="smooth-menu" to="services" offset={-50} smooth={true} duration={500}>
                                            Services
                                        </ScrollLink>
                                    </li>
                                    <li>
                                        <ScrollLink className="smooth-menu" to="portfolio" offset={-50} smooth={true} duration={500}>
                                            Portfolio
                                        </ScrollLink>
                                    </li>
                                    <li>
                                        <ScrollLink className="smooth-menu" to="resume" offset={-50} smooth={true} duration={500}>
                                            Resume
                                        </ScrollLink>
                                    </li>
                                    <li>
                                        <ScrollLink className="smooth-menu" to="contact" offset={-50} smooth={true} duration={500}>
                                            Contact
                                        </ScrollLink>
                                    </li>
                                </ul>
                                <p>Copyright  &copy; {(new Date().getFullYear())} Sadiq Baba Idris. All Rights Reserved</p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default FooterV1;