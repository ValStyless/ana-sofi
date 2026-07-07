<?php
// api/config/database.php

class Database {
private $host = "db5020735837.hosting-data.io";
private $db_name = "dbs15806618";
private $username = "dbu3733008";
private $password = "AnaSofi2026@123Mx#ui";

    public function getConnection() {
        $this->conn = null;

        try {
            // Conexión nativa por PDO optimizada para UTF-8 y MariaDB
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name, 
                $this->username, 
                $this->password,
                array(PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4")
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            // ⏰ REGLA MÁGICA: Sincroniza el reloj de IONOS con la hora de México
            $this->conn->exec("SET time_zone = '-06:00'");
        } catch(PDOException $exception) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode([
                "message" => "Error crítico de conexión a la base de datos.",
                "error" => $exception->getMessage()
            ]);
            exit;
        }

        return $this->conn;
    }
}
?>