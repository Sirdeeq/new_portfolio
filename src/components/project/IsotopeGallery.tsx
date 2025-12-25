import { useEffect, useRef, useState } from 'react';
import PortfolioData from "../../assets/jsonData/portfolio/PortfolioData.json"
import { Link } from "react-router-dom";

const IsotopeGallery = () => {

    const galleryRef = useRef<HTMLDivElement | null>(null);
    const [loadedImagesCount, setLoadedImagesCount] = useState(0);
    const totalImages = PortfolioData.length;

    const handleImageLoad = () => {
        setLoadedImagesCount((prevCount) => prevCount + 1);
    };

    // Disable Isotope masonry for equal heights - using flexbox instead
    useEffect(() => {
        // Just ensure all images are loaded, no masonry layout
        if (loadedImagesCount === totalImages && galleryRef.current) {
            // Add a class to indicate all images are loaded
            galleryRef.current.classList.add('images-loaded');
        }
    }, [loadedImagesCount, totalImages]);

    return (
        <>
            <div id="gallery-masonary" className="gallery-items colums-3" ref={galleryRef}>
                {PortfolioData.map(portfolio => (
                    <div className="gallery-item" key={portfolio.id}>
                        <div className="gallery-style-one">
                            <img src={`/assets/img/projects/${portfolio.thumb}`} alt="Thumb" onLoad={handleImageLoad} />
                            
                            {/* Project Status Badge */}
                            {portfolio.status && (
                                <div className="project-status">
                                    {portfolio.status}
                                </div>
                            )}
                            
                            <div className="info">
                                {/* Project Title with proper spacing */}
                                <h4><Link to={`/project-details/${portfolio.id}`}>{portfolio.title}</Link></h4>
                                
                                {/* Project Description if available */}
                                {portfolio.description && (
                                    <div className="project-description">
                                        {portfolio.description}
                                    </div>
                                )}
                                
                                <div className="overlay">
                                    <div className="content">
                                        {/* Tech Stack Tags with proper spacing */}
                                        <ul className="pf-tags">
                                            {portfolio.tags.map((data, index) =>
                                                <li key={index} >
                                                    <Link to="#" >{data}</Link>
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                    <div className="icon">
                                        <Link to={`/project-details/${portfolio.id}`}><i className="fas fa-long-arrow-right" /></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default IsotopeGallery;