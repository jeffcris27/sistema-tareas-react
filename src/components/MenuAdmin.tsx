import React from 'react';
import { Users, Shield, Briefcase, ClipboardList } from 'lucide-react';

type VistaAdmin = 'tareas' | 'analistas' | 'equipos' | 'usuarios';

interface MenuAdminProps {
  vistaActual: VistaAdmin;
  onCambiarVista: (vista: VistaAdmin) => void;
}

const MenuAdmin: React.FC<MenuAdminProps> = ({ vistaActual, onCambiarVista }) => {
  const menuItems = [
    { id: 'tareas' as VistaAdmin, label: 'Gestión de Tareas', icon: ClipboardList },
    { id: 'analistas' as VistaAdmin, label: 'Administrar Analistas', icon: Users },
    { id: 'equipos' as VistaAdmin, label: 'Administrar Equipos', icon: Briefcase },
    { id: 'usuarios' as VistaAdmin, label: 'Administrar Usuarios', icon: Shield },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-8">
        <nav className="flex space-x-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = vistaActual === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onCambiarVista(item.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 font-medium text-sm transition-colors duration-200
                  border-b-2 -mb-px
                  ${
                    isActive
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                  }
                `}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default MenuAdmin;
export type { VistaAdmin };
