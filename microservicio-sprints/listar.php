<?php
header("Content-Type: application/json");
require_line 'conexion.php';

try {
    $stmt = $pdo->query("SELECT * FROM sprints");
    $sprints = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($sprints);
} catch (PDOException $e) {
    echo json_encode(["error" => $e->getMessage()]);
}