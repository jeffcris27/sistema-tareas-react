import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginacionProps {
  paginaActual: number;
  totalPaginas: number;
  onCambioPagina: (pagina: number) => void;
}

const Paginacion: React.FC<PaginacionProps> = ({ paginaActual, totalPaginas, onCambioPagina }) => {
  const generarPaginas = (): (number | string)[] => {
    const paginas: (number | string)[] = [];
    const maxPaginasVisibles = 5;

    if (totalPaginas <= maxPaginasVisibles) {
      // Mostrar todas las páginas si son pocas
      for (let i = 1; i <= totalPaginas; i++) {
        paginas.push(i);
      }
    } else {
      // Mostrar páginas con puntos suspensivos
      if (paginaActual <= 3) {
        for (let i = 1; i <= 4; i++) {
          paginas.push(i);
        }
        paginas.push('...');
        paginas.push(totalPaginas);
      } else if (paginaActual >= totalPaginas - 2) {
        paginas.push(1);
        paginas.push('...');
        for (let i = totalPaginas - 3; i <= totalPaginas; i++) {
          paginas.push(i);
        }
      } else {
        paginas.push(1);
        paginas.push('...');
        for (let i = paginaActual - 1; i <= paginaActual + 1; i++) {
          paginas.push(i);
        }
        paginas.push('...');
        paginas.push(totalPaginas);
      }
    }

    return paginas;
  };

  return (
    <div className="flex items-center justify-center gap-2">
      {/* Botón Anterior */}
      <button
        onClick={() => onCambioPagina(paginaActual - 1)}
        disabled={paginaActual === 1}
        className={`
          flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200
          ${
            paginaActual === 1
              ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
          }
        `}
        title="Página anterior"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Números de página */}
      {generarPaginas().map((pagina, index) => {
        if (pagina === '...') {
          return (
            <span key={`dots-${index}`} className="px-2 text-gray-400">
              ...
            </span>
          );
        }

        const numeroPagina = pagina as number;
        const esActual = numeroPagina === paginaActual;

        return (
          <button
            key={numeroPagina}
            onClick={() => onCambioPagina(numeroPagina)}
            className={`
              flex items-center justify-center w-10 h-10 rounded-full border font-medium transition-all duration-200
              ${
                esActual
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
              }
            `}
          >
            {numeroPagina}
          </button>
        );
      })}

      {/* Botón Siguiente */}
      <button
        onClick={() => onCambioPagina(paginaActual + 1)}
        disabled={paginaActual === totalPaginas}
        className={`
          flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200
          ${
            paginaActual === totalPaginas
              ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
          }
        `}
        title="Página siguiente"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Paginacion;
