import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';

interface HomeLinkProps {
    closeMenu?: () => void;
}

const HomeLink: React.FC<HomeLinkProps> = ({ closeMenu }) => {
    const { actualTheme } = useTheme();
    const location = useLocation();
    
    // Determine the correct home path based on theme
    const homePath = actualTheme === 'dark' ? '/home-dark' : '/';
    
    // Check if we're currently on a home page
    const isActive = location.pathname === '/' || location.pathname === '/home-dark';
    
    const handleClick = () => {
        if (closeMenu) {
            closeMenu();
        }
    };

    return (
        <li>
            <Link 
                to={homePath} 
                className={isActive ? 'active' : ''}
                onClick={handleClick}
            >
                Home
            </Link>
        </li>
    );
};

export default HomeLink;