import React, { useState, useMemo, useEffect } from 'react';
import { Plus, LogOut } from 'lucide-react';
import { Tarea, Filtros, EstadoProceso, EstadoSolucion, Prioridad, Analista, Usuario as UsuarioType } from './types';
import { tareasIniciales, analistas as analistasIniciales, usuarios as usuariosIniciales } from './data';
import FiltrosComponent from './components/Filtros';
import TablaTask from './components/TablaTask';
import ModalTarea from './components/ModalTarea';
import Paginacion from './components/Paginacion';
import Login from './components/Login';
import { useAuth } from './context/AuthContext';
import MenuAdmin, { VistaAdmin } from './components/MenuAdmin';
import AdminAnalistas from './components/AdminAnalistas';
import AdminEquipos from './components/AdminEquipos';
import AdminUsuarios from './components/AdminUsuarios';
import { EquipoData } from './components/AdminEquipos';
import { useTareas } from './hooks/useTareas';
import { useAnalistas } from './hooks/useAnalistas';
import { useUsuarios } from './hooks/useUsuarios';
import { useEquipos } from './hooks/useEquipos';

function App() {
  const { usuario, login, logout, error, loading, usarAPI } = useAuth();

  // Hooks de API
  const tareasAPI = useTareas();
  const analistasAPI = useAnalistas();
  const usuariosAPI = useUsuarios();
  const equiposAPI = useEquipos();

  // Estados locales (fallback cuando no se usa API)
  const [tareasLocal, setTareasLocal] = useState<Tarea[]>(tareasIniciales);
  const [analistasLocal, setAnalistasLocal] = useState<Analista[]>(analistasIniciales);
  const [usuariosLocal, setUsuariosLocal] = useState<UsuarioType[]>(usuariosIniciales);
  const [equiposLocal, setEquiposLocal] = useState<EquipoData[]>([
    { nombre: 'CPE', descripcion: 'Equipo de Contabilidad y Presupuesto Empresarial' },
    { nombre: 'Recaudacion', descripcion: 'Equipo de Recaudación Tributaria' },
    { nombre: 'Registro', descripcion: 'Equipo de Registro de Contribuyentes' },
    { nombre: 'Fiscalizacion', descripcion: 'Equipo de Fiscalización Tributaria' },
    { nombre: 'Cobranza', descripcion: 'Equipo de Cobranza y Recuperación' },
  ]);

  // Determinar qué datos usar según el modo
  const tareas = usarAPI ? tareasAPI.tareas : tareasLocal;
  const setTareas = usarAPI ? tareasAPI.setTareas : setTareasLocal;
  const analistas = usarAPI ? analistasAPI.analistas : analistasLocal;
  const setAnalistas = usarAPI ? analistasAPI.setAnalistas : setAnalistasLocal;
  const usuarios = usarAPI ? usuariosAPI.usuarios : usuariosLocal;
  const setUsuarios = usarAPI ? usuariosAPI.setUsuarios : setUsuariosLocal;
  const equipos = usarAPI ? equiposAPI.equipos : equiposLocal;
  const setEquipos = usarAPI ? equiposAPI.setEquipos : setEquiposLocal;
  const [vistaAdmin, setVistaAdmin] = useState<VistaAdmin>('tareas');
  const [filtros, setFiltros] = useState<Filtros>({
    analista: '',
    equipo: '',
    estadoProceso: '',
    estadoSolucion: '',
    prioridad: '',
    busqueda: '',
  });
  const [modalAbierto, setModalAbierto] = useState(false);
  const [tareaEditando, setTareaEditando] = useState<Tarea | null>(null);
  const [paginaActual, setPaginaActual] = useState(1);
  const tareasPorPagina = 20;

  // Filtrar y ordenar tareas
  const tareasFiltradas = useMemo(() => {
    let resultado = [...tareas];

    // Si el usuario es Analista, filtrar solo sus tareas
    if (usuario && usuario.rol === 'Analista' && usuario.analistaId) {
      resultado = resultado.filter((t) => t.analista.id === usuario.analistaId);
    }

    // Si el usuario es Líder, filtrar solo las tareas de su equipo
    if (usuario && usuario.rol === 'Lider' && usuario.equipo) {
      resultado = resultado.filter((t) => t.analista.equipo === usuario.equipo);
    }

    // Aplicar filtros
    if (filtros.equipo) {
      resultado = resultado.filter((t) => t.analista.equipo === filtros.equipo);
    }
    if (filtros.analista) {
      resultado = resultado.filter((t) => t.analista.id === filtros.analista);
    }
    if (filtros.estadoProceso) {
      resultado = resultado.filter((t) => t.estadoProceso === filtros.estadoProceso);
    }
    if (filtros.estadoSolucion) {
      resultado = resultado.filter((t) => t.estadoSolucion === filtros.estadoSolucion);
    }
    if (filtros.prioridad) {
      resultado = resultado.filter((t) => t.prioridad === filtros.prioridad);
    }
    if (filtros.busqueda) {
      const busqueda = filtros.busqueda.toLowerCase();
      resultado = resultado.filter(
        (t) =>
          t.ticket.toLowerCase().includes(busqueda) ||
          t.titulo.toLowerCase().includes(busqueda) ||
          t.analista.nombre.toLowerCase().includes(busqueda) ||
          t.comentario.toLowerCase().includes(busqueda)
      );
    }

    // Ordenar por prioridad: Alta > Media > Baja
    const prioridadOrden: Record<Prioridad, number> = {
      Alta: 1,
      Media: 2,
      Baja: 3,
    };
    resultado.sort((a, b) => prioridadOrden[a.prioridad] - prioridadOrden[b.prioridad]);

    return resultado;
  }, [tareas, filtros, usuario]);

  // Calcular paginación
  const totalPaginas = Math.ceil(tareasFiltradas.length / tareasPorPagina);
  const indiceInicio = (paginaActual - 1) * tareasPorPagina;
  const indiceFin = indiceInicio + tareasPorPagina;
  const tareasPaginadas = tareasFiltradas.slice(indiceInicio, indiceFin);

  // Resetear a página 1 cuando cambian los filtros
  React.useEffect(() => {
    setPaginaActual(1);
  }, [filtros]);

  // Si no hay usuario logueado, mostrar login
  if (!usuario) {
    return <Login onLogin={login} error={error} loading={loading} />;
  }

  // Determinar permisos según el rol
  const esAdministrador = usuario.rol === 'Administrador';
  const esLider = usuario.rol === 'Lider';
  const puedeCrearTareas = esAdministrador || esLider;

  // Función para recargar tareas cuando se actualicen analistas
  const handleRecargarTareas = async () => {
    if (usarAPI && tareasAPI.fetchTareas) {
      await tareasAPI.fetchTareas();
    }
  };

  const handleCrearTarea = () => {
    setTareaEditando(null);
    setModalAbierto(true);
  };

  const handleEditarTarea = (tarea: Tarea) => {
    setTareaEditando(tarea);
    setModalAbierto(true);
  };

  const handleEliminarTarea = async (id: string) => {
    if (window.confirm('¿Está seguro de eliminar esta tarea?')) {
      if (usarAPI) {
        await tareasAPI.deleteTarea(id);
      } else {
        setTareas(tareas.filter((t) => t.id !== id));
      }
    }
  };

  const handleGuardarTarea = async (tarea: Tarea) => {
    if (tareaEditando) {
      // Editar tarea existente
      if (usarAPI) {
        await tareasAPI.updateTarea(tarea.id, tarea);
      } else {
        setTareas(tareas.map((t) => (t.id === tarea.id ? tarea : t)));
      }
    } else {
      // Crear nueva tarea
      if (usarAPI) {
        const nuevaTarea = { ...tarea };
        await tareasAPI.createTarea(nuevaTarea);
      } else {
        const nuevaTarea = {
          ...tarea,
          id: Date.now().toString(),
        };
        setTareas([...tareas, nuevaTarea]);
      }
    }
    setModalAbierto(false);
    setTareaEditando(null);
  };

  const handleCambiarEstadoProceso = async (id: string, nuevoEstado: EstadoProceso) => {
    const tareaActualizada = tareas.find((t) => t.id === id);
    if (!tareaActualizada) return;

    let estadoSolucion: EstadoSolucion = tareaActualizada.estadoSolucion;
    let orden = tareaActualizada.orden;

    // Lógica de estados dependientes
    if (nuevoEstado === 'Asignado') {
      estadoSolucion = 'Por Iniciar';
    } else if (nuevoEstado === 'Atendido') {
      estadoSolucion = '';
      orden = null;
    } else if (nuevoEstado === 'Iniciado' && tareaActualizada.estadoProceso !== 'Iniciado') {
      estadoSolucion = 'En Análisis';
    }

    const tareaModificada = {
      ...tareaActualizada,
      estadoProceso: nuevoEstado,
      estadoSolucion,
      orden,
    };

    if (usarAPI) {
      await tareasAPI.updateTarea(id, tareaModificada);
    } else {
      setTareas(
        tareas.map((t) => (t.id === id ? tareaModificada : t))
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Sistema de Gestión de Tareas</h1>
            <p className="text-sm text-gray-500 mt-1">
              Usuario: {usuario.nombre} | Rol: {usuario.rol}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {puedeCrearTareas && vistaAdmin === 'tareas' && (
              <button
                onClick={handleCrearTarea}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-sm"
              >
                <Plus size={20} />
                Nueva Tarea
              </button>
            )}
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-sm"
              title="Cerrar Sesión"
            >
              <LogOut size={20} />
              Salir
            </button>
          </div>
        </div>
      </div>

      {/* Menú Admin - Solo para Administradores */}
      {esAdministrador && (
        <MenuAdmin vistaActual={vistaAdmin} onCambiarVista={setVistaAdmin} />
      )}

      {/* Contenido según la vista seleccionada */}
      {vistaAdmin === 'tareas' && (
        <>
          {/* Filtros */}
          <div className="px-8 py-6">
            <FiltrosComponent filtros={filtros} setFiltros={setFiltros} analistas={analistas} usuario={usuario} />
          </div>

          {/* Tabla de tareas */}
          <div className="px-8 pb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <TablaTask
                tareas={tareasPaginadas}
                onEditar={handleEditarTarea}
                onEliminar={handleEliminarTarea}
                onCambiarEstado={handleCambiarEstadoProceso}
                esAdministrador={esAdministrador}
                usuario={usuario}
              />
            </div>
          </div>

          {/* Paginación */}
          {totalPaginas > 1 && (
            <div className="px-8 pb-8">
              <Paginacion
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                onCambioPagina={setPaginaActual}
              />
            </div>
          )}
        </>
      )}

      {vistaAdmin === 'analistas' && esAdministrador && (
        <AdminAnalistas
          analistas={analistas}
          onActualizar={setAnalistas}
          usarAPI={usarAPI}
          analistasAPI={analistasAPI}
          onCambioRealizado={handleRecargarTareas}
        />
      )}

      {vistaAdmin === 'equipos' && esAdministrador && (
        <AdminEquipos
          equipos={equipos}
          onActualizar={setEquipos}
          usarAPI={usarAPI}
          equiposAPI={equiposAPI}
        />
      )}

      {vistaAdmin === 'usuarios' && esAdministrador && (
        <AdminUsuarios
          usuarios={usuarios}
          analistas={analistas}
          onActualizar={setUsuarios}
          usarAPI={usarAPI}
          usuariosAPI={usuariosAPI}
        />
      )}

      {/* Modal */}
      {modalAbierto && (
        <ModalTarea
          tarea={tareaEditando}
          onGuardar={handleGuardarTarea}
          onCerrar={() => {
            setModalAbierto(false);
            setTareaEditando(null);
          }}
          analistas={analistas}
          usuario={usuario}
        />
      )}
    </div>
  );
}

export default App;
