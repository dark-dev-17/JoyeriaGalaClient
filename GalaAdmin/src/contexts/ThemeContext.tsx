// src/contexts/ThemeContext.tsx

import React, { createContext, useState, useContext, useEffect, type ReactNode } from 'react';

// 1. Define la interfaz para el contexto
interface ThemeContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

// 2. Crea el Contexto con valores iniciales
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 3. Define el Proveedor (Provider)
interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
    // 3.1. Inicializa el estado, leyendo la preferencia guardada o el sistema
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
        if (savedTheme) {
            return savedTheme;
        }
        // Detectar la preferencia del sistema operativo si no hay una guardada
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    // 3.2. Función para alternar el tema
    const toggleTheme = () => {
        setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
    };

    // 3.3. useEffect para aplicar la clase global y guardar la preferencia
    useEffect(() => {
        const body = document.body;
        // Aplicar la clase al <body>
        body.setAttribute('data-bs-theme', theme);
        // Guardar la preferencia
        localStorage.setItem('theme', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// 4. Hook personalizado para un uso fácil
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme debe ser usado dentro de un ThemeProvider');
    }
    return context;
};