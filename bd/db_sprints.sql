CREATE DATABASE IF NOT EXISTS db_sprints;
USE db_sprints;

CREATE TABLE IF NOT EXISTS sprints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO sprints (nombre, fecha_inicio, fecha_fin) VALUES 
('Sprint 1 - Core App', '2026-05-01', '2026-05-15'),
('Sprint 2 - Reportes', '2026-05-16', '2026-05-30');