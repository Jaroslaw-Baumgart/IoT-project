<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Only POST method is allowed."]);
    exit;
}

$inputData = file_get_contents("php://input");
if (!$inputData) {
    http_response_code(400);
    echo json_encode(["error" => "No input data received."]);
    exit;
}

$data = json_decode($inputData, true);
if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid JSON data."]);
    exit;
}

if (!isset($data['FinalMatrix'])) {
    http_response_code(400);
    echo json_encode(["error" => "'FinalMatrix' key is missing."]);
    exit;
}

$file = "matrix.json";
$finalData = json_encode($data['FinalMatrix'], JSON_PRETTY_PRINT);
if ($finalData === false) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to encode JSON data."]);
    exit;
}

if (file_put_contents($file, $finalData) === false) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to write data to file."]);
    exit;
}

http_response_code(200);
echo json_encode(["success" => true, "message" => "Data saved successfully."]);
?>
