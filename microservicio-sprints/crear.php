<?php
header("Content-Type: application/json");
require_line 'conexion.php';

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!empty($data['nombre']) && !empty($data['fecha_inicio']) && !empty($data['fecha_fin'])) {
    try {
        $stmt = $pdo->prepare("INSERT INTO sprints (nombre, fecha_inicio, fecha_fin) VALUES (?, ?, ?)");
        $stmt->execute([$data['nombre'], $data['fecha_inicio'], $data['fecha_fin']]);
        echo json_encode(["status" => "success", "id" => $pdo->lastInsertId()]);
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Datos incompletos"]);
}