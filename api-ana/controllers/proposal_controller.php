<?php
// api/controllers/proposal_controller.php

class ProposalController {
    private $db;

    public function __construct($dbConnection) {
        $this->db = $dbConnection;
    }

    // 1. Enviar una propuesta (PÚBLICO) -> POST /api/proposals
    public function create($data) {
        if (empty($data['fullName']) || empty($data['email']) || empty($data['message'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Los campos 'fullName', 'email' y 'message' son obligatorios."]);
            return;
        }

        $phone = !empty($data['phone']) ? trim($data['phone']) : null;

        try {
            $query = "INSERT INTO citizen_proposals (id, fullName, phone, email, message, status, createdAt) 
                      VALUES (UUID(), :fullName, :phone, :email, :message, 'unread', NOW())";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':fullName', $data['fullName']);
            $stmt->bindParam(':phone', $phone);
            $stmt->bindParam(':email', $data['email']);
            $stmt->bindParam(':message', $data['message']);

            if ($stmt->execute()) {
                header("HTTP/1.1 201 Created");
                echo json_encode(["message" => "✅ ¡Tu propuesta ha sido enviada con éxito! Espera respuesta vía correo electrónico."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al enviar la propuesta.", "error" => $e->getMessage()]);
        }
    }

    // 2. Obtener propuestas con filtros (PRIVADO - SOLO ADMIN) -> GET /api/proposals
    public function getAll($queryParams) {
        $status = $queryParams['status'] ?? 'all';
        $q = trim($queryParams['q'] ?? '');
        $limit = isset($queryParams['limit']) ? (int)$queryParams['limit'] : 10;
        $offset = isset($queryParams['offset']) ? (int)$queryParams['offset'] : 0;

        try {
            // Construcción dinámica de la consulta SQL (Igual a tu QueryBuilder de TypeORM)
            $conditions = ["1=1"];
            $params = [];

            if ($status === 'unread') {
                $conditions[] = "status = 'unread'";
            } elseif ($status === 'reviewed') {
                $conditions[] = "status != 'unread'";
            }

            if (!empty($q)) {
                $conditions[] = "(fullName LIKE :q OR email LIKE :q OR phone LIKE :q OR message LIKE :q)";
                $params[':q'] = "%$q%";
            }

            $whereSql = implode(" AND ", $conditions);

            // Obtener el total para la paginación del Frontend
            $countQuery = "SELECT COUNT(*) as total FROM citizen_proposals WHERE $whereSql";
            $countStmt = $this->db->prepare($countQuery);
            $countStmt->execute($params);
            $total = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];

            // Obtener los registros paginados
            $dataQuery = "SELECT * FROM citizen_proposals WHERE $whereSql ORDER BY createdAt DESC LIMIT :limit OFFSET :offset";
            $dataStmt = $this->db->prepare($dataQuery);
            
            foreach ($params as $key => $val) {
                $dataStmt->bindValue($key, $val);
            }
            $dataStmt->bindValue(':limit', $limit, PDO::PARAM_INT);
            $dataStmt->bindValue(':offset', $offset, PDO::PARAM_INT);
            $dataStmt->execute();

            $proposals = $dataStmt->fetchAll(PDO::FETCH_ASSOC);

            // Conteos rápidos para los badges superiores del modal
            $unreadCount = $this->db->query("SELECT COUNT(*) FROM citizen_proposals WHERE status = 'unread'")->fetchColumn();
            $reviewedCount = $this->db->query("SELECT COUNT(*) FROM citizen_proposals WHERE status != 'unread'")->fetchColumn();

            header("HTTP/1.1 200 OK");
            echo json_encode([
                "proposals" => $proposals,
                "total" => (int)$total,
                "counts" => ["unread" => (int)$unreadCount, "reviewed" => (int)$reviewedCount]
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al obtener las propuestas.", "error" => $e->getMessage()]);
        }
    }

    // 3. Cambiar estatus (PRIVADO - SOLO ADMIN) -> PATCH /api/proposals/:id/status
    public function updateStatus($id, $data) {
        $status = $data['status'] ?? '';
        $validStatuses = ['unread', 'read', 'attended'];

        if (!in_array($status, $validStatuses)) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Estado no válido."]);
            return;
        }

        try {
            $query = "UPDATE citizen_proposals SET status = :status WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':status', $status);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                header("HTTP/1.1 200 OK");
                echo json_encode(["message" => "Propuesta marcada como $status con éxito."]);
            } else {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Propuesta no encontrada o sin cambios."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al actualizar el estado.", "error" => $e->getMessage()]);
        }
    }

    // 4. Eliminar propuesta (PRIVADO - SOLO ADMIN) -> DELETE /api/proposals/:id
    public function delete($id) {
        try {
            $query = "DELETE FROM citizen_proposals WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                header("HTTP/1.1 200 OK");
                echo json_encode(["message" => "Propuesta eliminada con éxito."]);
            } else {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Propuesta no encontrada."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al eliminar la propuesta.", "error" => $e->getMessage()]);
        }
    }
}
?>