<?php
header("Content-Type: application/json");
require_line 'conexion.php';

$sprint_id = isset($_GET['sprint_id']) ? intval($_GET['sprint_id']) : 0;

try {
    if ($sprint_id > 0) {
        $stmt = $pdo->prepare("SELECT * FROM historias_usuario WHERE sprint_id = ?");
        $stmt->execute([$sprint_id]);
    } else {
        $stmt = $pdo->query("SELECT * FROM historias_usuario");
    }
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
} catch (PDOException $e) {
    echo json_encode(["error" => $e->getMessage()]);
}