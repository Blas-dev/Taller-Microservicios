<?php
header("Content-Type: application/json");
require_line 'conexion.php';

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!empty($data['titulo']) && !empty($data['responsable']) && isset($data['sprint_id'])) {
    try {
        $stmt = $pdo->prepare("INSERT INTO historias_usuario (titulo, descripcion, puntos, estado, responsable, sprint_id) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $data['titulo'],
            $data['descripcion'] ?? '',
            $data['puntos'] ?? 1,
            $data['estado'] ?? 'nueva',
            $data['responsable'],
            $data['sprint_id']
        ]);
        echo json_encode(["status" => "success"]);
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Datos incompletos"]);
}