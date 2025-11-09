-- Script para crear el esquema de la base de datos en MySQL
-- Base de datos: sistema_tareas

CREATE DATABASE IF NOT EXISTS sistema_tareas;
USE sistema_tareas;

-- Tabla de Equipos
CREATE TABLE IF NOT EXISTS equipos (
    nombre VARCHAR(50) PRIMARY KEY,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de Analistas
CREATE TABLE IF NOT EXISTS analistas (
    id VARCHAR(10) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    equipo VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (equipo) REFERENCES equipos(nombre) ON DELETE RESTRICT
);

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    rol ENUM('Administrador', 'Lider', 'Analista') NOT NULL,
    analista_id VARCHAR(10),
    equipo VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (analista_id) REFERENCES analistas(id) ON DELETE SET NULL,
    FOREIGN KEY (equipo) REFERENCES equipos(nombre) ON DELETE SET NULL
);

-- Tabla de Tareas
CREATE TABLE IF NOT EXISTS tareas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    analista_id VARCHAR(10) NOT NULL,
    ticket VARCHAR(50) NOT NULL,
    titulo TEXT NOT NULL,
    estado_proceso ENUM('Asignado', 'Iniciado', 'Atendido', 'Devuelto', 'Cerrado', 'Rechazado') NOT NULL DEFAULT 'Asignado',
    estado_solucion VARCHAR(50),
    prioridad ENUM('Baja', 'Media', 'Alta') NOT NULL DEFAULT 'Media',
    orden INT,
    fecha_proyectada DATE NOT NULL,
    comentario TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (analista_id) REFERENCES analistas(id) ON DELETE RESTRICT
);

-- Índices para mejorar el rendimiento
CREATE INDEX idx_tareas_analista ON tareas(analista_id);
CREATE INDEX idx_tareas_estado_proceso ON tareas(estado_proceso);
CREATE INDEX idx_tareas_prioridad ON tareas(prioridad);
CREATE INDEX idx_usuarios_username ON usuarios(username);
CREATE INDEX idx_analistas_equipo ON analistas(equipo);
