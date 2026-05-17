CREATE DATABASE IF NOT EXISTS db_historias;
USE db_historias;

CREATE TABLE IF NOT EXISTS historias_usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT NULL,
    puntos INT NOT NULL DEFAULT 1,
    estado ENUM('nueva', 'activa', 'finalizada', 'impedimento') NOT NULL DEFAULT 'nueva',
    responsable VARCHAR(100) NOT NULL,
    sprint_id INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO historias_usuario (titulo, descripcion, puntos, estado, responsable, sprint_id) VALUES 
('Crear Login básico', 'Desarrollar la interfaz de acceso', 3, 'finalizada', 'Carlos Pérez', 1),
('CRUD de Historias', 'Permitir crear y editar historias', 5, 'activa', 'Ana Gómez', 1),
('Generar PDF de Reporte', 'Exportar las estadísticas del sprint', 8, 'impedimento', 'Carlos Pérez', 2),
('Diseño del Dashboard', 'Maquetar la vista principal con CSS', 2, 'nueva', 'Juan Marta', 2);