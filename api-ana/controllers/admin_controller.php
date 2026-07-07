<?php
// api/controllers/admin_controller.php

class AdminController {
    private $db;

    public function __construct($dbConnection) {
        $this->db = $dbConnection;
    }

    // 1. OBTENER ESTADÍSTICAS DEL DASHBOARD -> GET /api/admin/stats
    public function getDashboardStats() {
        try {
            // Conteos globales
            $totalUsers = $this->db->query("SELECT COUNT(*) FROM users")->fetchColumn();
            $totalThreads = $this->db->query("SELECT COUNT(*) FROM forum_threads")->fetchColumn();
            $totalPosts = $this->db->query("SELECT COUNT(*) FROM forum_posts")->fetchColumn();

            // Encuestas
            $surveyQuery = "SELECT channel, COUNT(*) as count FROM survey_responses GROUP BY channel";
            $surveyRows = $this->db->query($surveyQuery)->fetchAll(PDO::FETCH_ASSOC);
            $survey = ["facebook" => 0, "instagram" => 0, "tiktok" => 0, "propaganda" => 0];
            foreach ($surveyRows as $row) {
                if (isset($survey[$row['channel']])) {
                    $survey[$row['channel']] = (int)$row['count'];
                }
            }

            // Agrupación de Usuarios por Zona
            $zoneQuery = "SELECT COALESCE(zone, 'Otra') as zone, COUNT(*) as count FROM users GROUP BY zone";
            $zoneRows = $this->db->query($zoneQuery)->fetchAll(PDO::FETCH_ASSOC);
            $zones = [];
            foreach ($zoneRows as $row) {
                $zones[$row['zone']] = (int)$row['count'];
            }

            // Agrupación de Edades usando CASE
            $ageQuery = "SELECT 
                            SUM(CASE WHEN age BETWEEN 18 AND 29 THEN 1 ELSE 0 END) as jovenes,
                            SUM(CASE WHEN age BETWEEN 30 AND 59 THEN 1 ELSE 0 END) as adultos,
                            SUM(CASE WHEN age >= 60 THEN 1 ELSE 0 END) as ancianos
                         FROM users";
            $ageRow = $this->db->query($ageQuery)->fetch(PDO::FETCH_ASSOC);
            
            $ageDistribution = [
                "jovenes" => (int)($ageRow['jovenes'] ?? 0),
                "adultos" => (int)($ageRow['adultos'] ?? 0),
                "ancianos" => (int)($ageRow['ancianos'] ?? 0)
            ];

            header("HTTP/1.1 200 OK");
            echo json_encode([
                "totalUsers" => (int)$totalUsers,
                "totalThreads" => (int)$totalThreads,
                "totalPosts" => (int)$totalPosts,
                "activeCampaigns" => 1,
                "survey" => $survey,
                "zones" => $zones,
                "ageDistribution" => $ageDistribution
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al cargar estadísticas.", "error" => $e->getMessage()]);
        }
    }

    // 2. OBTENER LISTA DE USUARIOS CON FILTROS -> GET /api/admin/users
    public function getUsers($queryParams) {
        $limit = isset($queryParams['limit']) ? max(1, min(100, (int)$queryParams['limit'])) : 10;
        $offset = isset($queryParams['offset']) ? max(0, (int)$queryParams['offset']) : 0;
        $q = trim($queryParams['q'] ?? '');
        $field = trim($queryParams['field'] ?? '');
        $onlyAdmin = ($queryParams['onlyAdmin'] ?? 'false') === 'true';
        $dateRange = $queryParams['dateRange'] ?? 'all';
        $ageRange = strtolower(trim($queryParams['ageRange'] ?? ''));

        try {
            $conditions = ["1=1"];
            $params = [];

            if ($onlyAdmin) {
                $conditions[] = "role = 'admin'";
            }

            if (!empty($q)) {
                if ($field === 'username') {
                    $conditions[] = "username LIKE :q";
                    $params[':q'] = "%$q%";
                } elseif ($field === 'email') {
                    $conditions[] = "email LIKE :q";
                    $params[':q'] = "%$q%";
                } elseif ($field === 'role') {
                    $conditions[] = "role = :qExact";
                    $params[':qExact'] = $q;
                } else {
                    $conditions[] = "(username LIKE :q OR email LIKE :q)";
                    $params[':q'] = "%$q%";
                }
            }

            if ($dateRange !== 'all') {
                if ($dateRange === 'today') {
                    $conditions[] = "DATE(createdAt) = CURDATE()";
                } elseif ($dateRange === 'week') {
                    $conditions[] = "createdAt >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)";
                } elseif ($dateRange === 'month') {
                    $conditions[] = "createdAt >= DATE_SUB(CURDATE(), INTERVAL 1 MONTH)";
                }
            }

            if ($ageRange === 'jovenes') {
                $conditions[] = "age BETWEEN 18 AND 29";
            } elseif ($ageRange === 'adultos') {
                $conditions[] = "age BETWEEN 30 AND 59";
            } elseif ($ageRange === 'ancianos') {
                $conditions[] = "age >= 60";
            }

            $whereSql = implode(" AND ", $conditions);

            $countQuery = "SELECT COUNT(*) as total FROM users WHERE $whereSql";
            $countStmt = $this->db->prepare($countQuery);
            $countStmt->execute($params);
            $total = $countStmt->fetchColumn();

            $dataQuery = "SELECT id, username, email, role, createdAt, age, zone 
                          FROM users WHERE $whereSql ORDER BY createdAt DESC LIMIT :limit OFFSET :offset";
            $dataStmt = $this->db->prepare($dataQuery);

            foreach ($params as $key => $val) {
                $dataStmt->bindValue($key, $val);
            }
            $dataStmt->bindValue(':limit', $limit, PDO::PARAM_INT);
            $dataStmt->bindValue(':offset', $offset, PDO::PARAM_INT);
            $dataStmt->execute();

            $users = $dataStmt->fetchAll(PDO::FETCH_ASSOC);

            header("HTTP/1.1 200 OK");
            echo json_encode(["users" => $users, "total" => (int)$total]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al cargar usuarios.", "error" => $e->getMessage()]);
        }
    }

    // 3. ACTUALIZAR USUARIO -> PUT /api/admin/users/:id
    public function updateUser($id, $data) {
        try {
            // Evitar cambiar ID o contraseñas por esta vía
            $updates = [];
            $params = [':id' => $id];

            if (isset($data['username'])) {
                $updates[] = "username = :username";
                $params[':username'] = $data['username'];
            }
            if (isset($data['email'])) {
                $updates[] = "email = :email";
                $params[':email'] = $data['email'];
            }
            if (isset($data['role'])) {
                $role = strtolower($data['role']) === 'admin' ? 'admin' : 'user';
                $updates[] = "role = :role";
                $params[':role'] = $role;
            }

            if (empty($updates)) {
                header("HTTP/1.1 400 Bad Request");
                echo json_encode(["message" => "No se enviaron datos para actualizar."]);
                return;
            }

            $setSql = implode(", ", $updates);
            $query = "UPDATE users SET $setSql WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->execute($params);

            if ($stmt->rowCount() > 0) {
                header("HTTP/1.1 200 OK");
                echo json_encode(["message" => "Usuario actualizado con éxito."]);
            } else {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Usuario no encontrado o sin cambios."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al actualizar usuario.", "error" => $e->getMessage()]);
        }
    }

    // 4. ELIMINAR USUARIO -> DELETE /api/admin/users/:id
    public function deleteUser($id) {
        try {
            $query = "DELETE FROM users WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                header("HTTP/1.1 200 OK");
                echo json_encode(["message" => "Usuario eliminado."]);
            } else {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Usuario no encontrado."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al eliminar usuario.", "error" => $e->getMessage()]);
        }
    }

    // 5. SUBIR ARCHIVOS FÍSICOS -> POST /api/admin/uploads
    public function uploadMedia($data) {
        $target = isset($data['target']) ? preg_replace('/[^a-z0-9\-]/i', '', strtolower($data['target'])) : 'misc';
        $filename = $data['filename'] ?? '';
        $base64Data = $data['dataBase64'] ?? ($data['data'] ?? '');

        if (empty($filename) || empty($base64Data)) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Filename y data son requeridos."]);
            return;
        }

        // Crear la ruta hacia public/uploads en el servidor de IONOS
        $uploadsDir = __DIR__ . '/../../public/uploads/' . $target;
        if (!file_exists($uploadsDir)) {
            mkdir($uploadsDir, 0755, true);
        }

        // Limpiar el header de base64 si viene con data URL
        if (preg_match('/^data:.*;base64,(.*)$/', $base64Data, $matches)) {
            $base64Data = $matches[1];
        }

        $decodedData = base64_decode($base64Data);
        if ($decodedData === false) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Datos base64 inválidos."]);
            return;
        }

        $extension = pathinfo($filename, PATHINFO_EXTENSION) ?: 'png';
        $safeName = time() . '-' . rand(100000, 999999) . '.' . $extension;
        $outPath = $uploadsDir . '/' . $safeName;

        file_put_contents($outPath, $decodedData);

        header("HTTP/1.1 200 OK");
        echo json_encode(["url" => "/uploads/$target/$safeName"]);
    }
}
?>