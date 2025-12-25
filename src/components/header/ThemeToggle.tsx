import React from 'react';
import { useTheme } from '../../hooks/useTheme';

const ThemeToggle = () => {
    const { theme, actualTheme, toggleTheme } = useTheme();

    const getIcon = () => {
        if (theme === 'system') {
            return 'fas fa-desktop';
        }
        return actualTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    };

    const getTooltip = () => {
        if (theme === 'system') {
            return `System (${actualTheme})`;
        }
        return theme === 'dark' ? 'Dark Mode' : 'Light Mode';
    };

    return (
        <li className="theme-toggle">
            <button 
                onClick={toggleTheme}
                className="theme-toggle-btn"
                title={getTooltip()}
                aria-label={`Switch theme. Current: ${getTooltip()}`}
            >
                <i className={getIcon()}></i>
            </button>
        </li>
    );
};

export default ThemeToggle;