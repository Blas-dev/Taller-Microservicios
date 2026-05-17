<?php
header("Content-Type: application/json");
require_line 'conexion.php';

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!empty($data['id']) && !empty($data['estado'])) {
    try {
        $stmt = $pdo->prepare("UPDATE historias_usuario SET titulo = ?, descripcion = ?, puntos = ?, estado = ?, responsable = ? WHERE id = ?");
        $stmt->execute([
            $data['titulo'],
            $data['descripcion'],
            $data['puntos'],
            $data['estado'],
            $data['responsable'],
            $data['id']
        ]);
        echo json_encode(["status" => "success"]);
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Datos insuficientes"]);
}