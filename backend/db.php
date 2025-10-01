<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "detector_de_ruidos";

$conn = new mysqli($host, $user, $pass, $dbname, 3306);
if ($conn->connect_error) {
    die("Error de conexion;" . $conn->connect_error);
}
?>