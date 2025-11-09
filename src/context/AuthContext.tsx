import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Usuario } from '../types';
import { usuarios } from '../data';
import { usuariosApi } from '../services/api';

interface AuthContextType {
  usuario: Usuario | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  error: string | null;
  loading: boolean;
  usarAPI: boolean;
  setUsarAPI: (usar: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [usarAPI, setUsarAPI] = useState<boolean>(true); // Flag para usar API o datos locales

  const login = async (username: string, password: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      if (usarAPI) {
        // Login usando API
        const { usuario: usuarioEncontrado, token } = await usuariosApi.login(username, password);

        if (usuarioEncontrado) {
          setUsuario(usuarioEncontrado);
          // Guardar token en localStorage
          localStorage.setItem('auth_token', token);
          setLoading(false);
          return true;
        }
      } else {
        // Login usando datos locales (modo de desarrollo)
        const usuarioEncontrado = usuarios.find(
          (u) => u.username === username && u.password === password
        );

        if (usuarioEncontrado) {
          setUsuario(usuarioEncontrado);
          setLoading(false);
          return true;
        }
      }

      setError('Usuario o contraseña incorrectos');
      setLoading(false);
      return false;
    } catch (err) {
      console.error('Error en login:', err);
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión');
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUsuario(null);
    setError(null);
    // Limpiar token del localStorage
    localStorage.removeItem('auth_token');
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout, error, loading, usarAPI, setUsarAPI }}>
      {children}
    </AuthContext.Provider>
  );
};
