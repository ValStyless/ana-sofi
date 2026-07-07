<?php
// api/controllers/survey_controller.php

class SurveyController {
    private $db;

    public function __construct($dbConnection) {
        $this->db = $dbConnection;
    }

    // 1. REGISTRAR UN VOTO DEL POP-UP (PÚBLICO) -> POST /api/survey
    public function submitSurvey($data) {
        if (empty($data['channel'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Falta enviar el canal."]);
            return;
        }

        $channel = strtolower(trim($data['channel']));
        // Enums idénticos a tus entidades de TypeORM
        $validChannels = ['facebook', 'instagram', 'tiktok', 'propaganda'];

        if (!in_array($channel, $validChannels)) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Opción de encuesta no válida."]);
            return;
        }

        try {
            $query = "INSERT INTO survey_responses (id, channel, createdAt) VALUES (UUID(), :channel, NOW())";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':channel', $channel);

            if ($stmt->execute()) {
                header("HTTP/1.1 201 Created");
                echo json_encode(["message" => "¡Voto registrado con éxito!"]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al registrar la encuesta.", "error" => $e->getMessage()]);
        }
    }

    // 2. VER RESULTADOS AGRUPADOS (PRIVADO - SOLO ADMIN) -> GET /api/survey
    public function getSurveyResults() {
        try {
            $query = "SELECT channel, COUNT(id) as count FROM survey_responses GROUP BY channel";
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

            // Tipar los conteos a enteros para evitar problemas con las gráficas de React
            foreach ($results as &$row) {
                $row['count'] = (int)$row['count'];
            }

            header("HTTP/1.1 200 OK");
            echo json_encode($results);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al obtener resultados globales.", "error" => $e->getMessage()]);
        }
    }

    // 3. DEVOLVER CONTEOS MAPEADOS CLAVE-VALOR (PÚBLICO) -> GET /api/survey/counts
    public function getSurveyCounts() {
        try {
            $query = "SELECT channel, COUNT(id) as count FROM survey_responses GROUP BY channel";
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

            // Inicializar la estructura limpia idéntica a la que espera tu Frontend
            $counts = [
                "facebook" => 0,
                "instagram" => 0,
                "tiktok" => 0,
                "propaganda" => 0
            ];

            foreach ($rows as $row) {
                $ch = strtolower($row['channel']);
                if (array_key_exists($ch, $counts)) {
                    $counts[$ch] = (int)$row['count'];
                }
            }

            header("HTTP/1.1 200 OK");
            echo json_encode(["counts" => $counts]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al obtener los conteos agregados de la encuesta.", "error" => $e->getMessage()]);
        }
    }
}
?>