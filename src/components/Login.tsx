import React, { useState } from 'react';
import { LogIn, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string, password: string) => Promise<boolean>;
  error: string | null;
  loading?: boolean;
}

const Login: React.FC<LoginProps> = ({ onLogin, error, loading = false }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onLogin(username, password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <LogIn className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Sistema de Gestión de Tareas</h1>
            <p className="text-gray-500 mt-2">Ingrese sus credenciales</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Usuario
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Ingrese su usuario"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Ingrese su contraseña"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              <LogIn size={20} />
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg max-h-64 overflow-y-auto">
            <p className="text-xs text-gray-600 font-semibold mb-2">Usuarios de prueba:</p>
            <div className="text-xs text-gray-600 space-y-1">
              <p className="font-semibold text-blue-700">Administradores:</p>
              <p className="ml-2">• admin / admin123</p>
              <p className="ml-2">• JCONDOR / 123456</p>

              <p className="font-semibold text-purple-700 mt-2">Líderes de Equipo:</p>
              <p className="ml-2">• lider.cpe / 123456 (CPE)</p>
              <p className="ml-2">• lider.recaudacion / 123456 (Recaudación)</p>
              <p className="ml-2">• lider.registro / 123456 (Registro)</p>
              <p className="ml-2">• lider.fiscalizacion / 123456 (Fiscalización)</p>
              <p className="ml-2">• lider.cobranza / 123456 (Cobranza)</p>

              <p className="font-semibold text-green-700 mt-2">Analistas:</p>
              <p className="ml-2">• jefferson / 123456 (RM26-CPE)</p>
              <p className="ml-2">• ana / 123456 (AZ01-Recaudación)</p>
              <p className="ml-2">• luis / 123456 (AU50-Registro)</p>
              <p className="ml-2">• omar / 123456 (OM10-Fiscalización)</p>
              <p className="ml-2">• laura / 123456 (PQ25-Cobranza)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
