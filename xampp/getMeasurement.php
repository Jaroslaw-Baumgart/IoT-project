<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

class Measurement
{
    public $yaw;
    public $pitch;
    public $roll;
    public $temperature;
    public $humidity;
    public $y_axis;
    public $x_axis;
    public $middle_button;
    public $pressure;
}

$measurement = new Measurement();
$measurement->yaw = rand(0, 360);
$measurement->pitch = rand(-90, 90);
$measurement->roll = rand(-180, 180);
$measurement->temperature = rand(-10, 40);
$measurement->humidity = rand(0, 100);
$measurement->y_axis = rand(-1, 1);
$measurement->x_axis = rand(-1, 1);
$measurement->middle_button = rand(0, 1);
$measurement->pressure = rand(900, 1100);

echo json_encode($measurement);
?>
