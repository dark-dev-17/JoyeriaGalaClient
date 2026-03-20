// src/components/ThemeToggle.tsx

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from 'react-bootstrap';
import { SunFill, MoonFill } from 'react-bootstrap-icons';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <Button
            variant={theme === 'dark' ? 'outline-light' : 'outline-dark'}
            onClick={toggleTheme}
            className="ms-3"
            aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
        >
            {theme === 'light' ? (
                <>
                    <MoonFill className="me-2" />
                </>
            ) : (
                <>
                    <SunFill className="me-2" />
                </>
            )}
        </Button>
    );
};

export default ThemeToggle;