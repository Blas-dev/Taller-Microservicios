<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

$sprint_id = isset($_GET['sprint_id']) ? intval($_GET['sprint_id']) : 0;

if ($sprint_id <= 0) {
    echo json_encode(["error" => "Sprint ID requerido"]);
    exit;
}

$url = "http://localhost/Taller-Microservicios/microservicio-historias/listar.php?sprint_id=" . $sprint_id;
$response = file_get_contents($url);
$historias = json_decode($response, true);

if (!is_array($historias)) {
    echo json_encode(["error" => "No se pudieron obtener las historias"]);
    exit;
}

$reporte = [
    "general" => [
        "total_historias" => count($historias),
        "finalizadas" => 0,
        "pendientes" => 0,
        "impedimentos" => 0
    ],
    "por_responsable" => []
];

foreach ($historias as $h) {
    $estado = $h['estado'];
    $resp = $h['responsable'];

    if ($estado === 'finalizada') {
        $reporte['general']['finalizadas']++;
    } elseif ($estado === 'impedimento') {
        $reporte['general']['impedimentos']++;
    } else {
        $reporte['general']['pendientes']++;
    }

    if (!isset($reporte['por_responsable'][$resp])) {
        $reporte['por_responsable'][$resp] = ["finalizadas" => 0, "pendientes" => 0, "impedimentos" => 0];
    }

    if ($estado === 'finalizada') {
        $reporte['por_responsable'][$resp]['finalizadas']++;
    } elseif ($estado === 'impedimento') {
        $reporte['por_responsable'][$resp]['impedimentos']++;
    } else {
        $reporte['por_responsable'][$resp]['pendientes']++;
    }
}

echo json_encode($reporte);