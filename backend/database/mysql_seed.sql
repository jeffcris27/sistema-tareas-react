-- Script para insertar datos de prueba en MySQL
USE sistema_tareas;

-- Insertar Equipos
INSERT INTO equipos (nombre, descripcion) VALUES
('CPE', 'Equipo de Contabilidad y Presupuesto Empresarial'),
('Recaudacion', 'Equipo de Recaudación Tributaria'),
('Registro', 'Equipo de Registro de Contribuyentes'),
('Fiscalizacion', 'Equipo de Fiscalización Tributaria'),
('Cobranza', 'Equipo de Cobranza y Recuperación');

-- Insertar Analistas
INSERT INTO analistas (id, nombre, equipo) VALUES
('RM26', 'Jefferson', 'CPE'),
('AZ01', 'Ana', 'Recaudacion'),
('LM12', 'Luis', 'Registro'),
('CP03', 'Carlos', 'Fiscalizacion'),
('MR45', 'Maria', 'Cobranza');

-- Insertar Usuarios
-- Nota: En producción, las contraseñas deben estar hasheadas con bcrypt
INSERT INTO usuarios (username, password, nombre, rol, analista_id, equipo) VALUES
-- Administradores
('admin', 'admin123', 'Administrador', 'Administrador', NULL, NULL),
('JCONDOR', '123456', 'Juan Condor', 'Administrador', NULL, NULL),

-- Líderes de Equipo
('lider.cpe', '123456', 'Líder CPE', 'Lider', NULL, 'CPE'),
('lider.recaudacion', '123456', 'Líder Recaudación', 'Lider', NULL, 'Recaudacion'),
('lider.registro', '123456', 'Líder Registro', 'Lider', NULL, 'Registro'),
('lider.fiscalizacion', '123456', 'Líder Fiscalización', 'Lider', NULL, 'Fiscalizacion'),
('lider.cobranza', '123456', 'Líder Cobranza', 'Lider', NULL, 'Cobranza'),

-- Analistas
('jefferson', '123456', 'Jefferson - Analista', 'Analista', 'RM26', 'CPE'),
('ana', '123456', 'Ana - Analista', 'Analista', 'AZ01', 'Recaudacion'),
('luis', '123456', 'Luis - Analista', 'Analista', 'LM12', 'Registro'),
('carlos', '123456', 'Carlos - Analista', 'Analista', 'CP03', 'Fiscalizacion'),
('maria', '123456', 'Maria - Analista', 'Analista', 'MR45', 'Cobranza');

-- Insertar Tareas de ejemplo
INSERT INTO tareas (analista_id, ticket, titulo, estado_proceso, estado_solucion, prioridad, orden, fecha_proyectada, comentario) VALUES
('RM26', 'TK-001', 'Revisar presupuesto Q1', 'Asignado', 'Por Iniciar', 'Alta', 1, '2025-01-15', 'Urgente para cierre trimestral'),
('AZ01', 'TK-002', 'Actualizar tabla de impuestos', 'Iniciado', 'En Análisis', 'Media', 2, '2025-01-20', 'Cambios en legislación'),
('LM12', 'TK-003', 'Registrar nuevos contribuyentes', 'Atendido', 'Raíz Identificada', 'Baja', NULL, '2025-01-18', 'Proceso completado'),
('CP03', 'TK-004', 'Auditoría fiscal empresa XYZ', 'Devuelto', 'Detenido', 'Alta', 3, '2025-01-25', 'Falta documentación'),
('MR45', 'TK-005', 'Seguimiento de deuda pendiente', 'Cerrado', 'Pase / Solución en Ejecución', 'Media', NULL, '2025-01-10', 'Caso cerrado');
