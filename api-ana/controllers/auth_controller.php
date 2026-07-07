<?php
// api/controllers/auth_controller.php

class AuthController {
    private $db;

    public function __construct($dbConnection) {
        $this->db = $dbConnection;
    }

    // 1. REGISTRAR UN CIUDADANO -> POST /api/auth/register
    public function register($data) {
        if (empty($data['username']) || empty($data['email']) || empty($data['password']) || empty($data['age']) || empty($data['zone'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Todos los campos (username, email, password, age, zone) son obligatorios."]);
            return;
        }

        if ((int)$data['age'] < 18) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "La edad mínima permitida es 18 años."]);
            return;
        }

        try {
            // Verificar si el correo o usuario ya existen para no duplicar
            $checkQuery = "SELECT id FROM users WHERE email = :email OR username = :username LIMIT 1";
            $checkStmt = $this->db->prepare($checkQuery);
            $checkStmt->bindParam(':email', $data['email']);
            $checkStmt->bindParam(':username', $data['username']);
            $checkStmt->execute();

            if ($checkStmt->rowCount() > 0) {
                header("HTTP/1.1 400 Bad Request");
                echo json_encode(["message" => "El nombre de usuario o el correo electrónico ya están registrados."]);
                return;
            }

            // ENCRIPTACIÓN BCRYPT NATIVA (Equivalente exacto a bcrypt.hash en Node)
            $hashedPassword = password_hash($data['password'], PASSWORD_BCRYPT, ["cost" => 10]);
            
            // Definimos el rol por defecto como 'user'
            $role = "user";

            $query = "INSERT INTO users (id, username, email, password, age, zone, role, createdAt, updatedAt) 
                      VALUES (UUID(), :username, :email, :password, :age, :zone, :role, NOW(), NOW())";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':username', $data['username']);
            $stmt->bindParam(':email', $data['email']);
            $stmt->bindParam(':password', $hashedPassword);
            $stmt->bindValue(':age', (int)$data['age'], PDO::PARAM_INT);
            $stmt->bindParam(':zone', $data['zone']);
            $stmt->bindParam(':role', $role);

            if ($stmt->execute()) {
                header("HTTP/1.1 201 Created");
                echo json_encode(["message" => "Usuario registrado con éxito. Ya puedes iniciar sesión."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al registrar el usuario.", "error" => $e->getMessage()]);
        }
    }

    // 2. INICIAR SESIÓN (LOGIN) -> POST /api/auth/login
    public function login($data) {
        if (empty($data['username']) && empty($data['email'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Se requiere el usuario o correo electrónico."]);
            return;
        }
        if (empty($data['password'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "La contraseña es obligatoria."]);
            return;
        }

        $loginTarget = !empty($data['email']) ? $data['email'] : $data['username'];

        try {
            // Buscar al usuario por email o por username
            $query = "SELECT * FROM users WHERE email = :target OR username = :target LIMIT 1";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':target', $loginTarget);
            $stmt->execute();

            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            // VERIFICACIÓN DE CONTRASEÑA BCRYPT
            if (!$user || !password_verify($data['password'], $user['password'])) {
                header("HTTP/1.1 401 Unauthorized");
                echo json_encode(["message" => "Credenciales incorrectas. Verifica tus datos."]);
                return;
            }

            // Crear el Payload exactamente igual al que espera tu Frontend
            $tokenPayload = [
                "userId" => $user['id'],
                "role" => $user['role'],
                "username" => $user['username'],
                "exp" => time() + (24 * 60 * 60) // Expira en 24 horas
            ];

            // Generar el Token firmado con nuestro JWTHelper nativo
            $jwtToken = JWTHelper::encode($tokenPayload);

            header("HTTP/1.1 200 OK");
            echo json_encode([
                "token" => $jwtToken,
                "user" => [
                    "id" => $user['id'],
                    "username" => $user['username'],
                    "email" => $user['email'],
                    "role" => $user['role'],
                    "zone" => $user['zone'],
                    "age" => (int)$user['age']
                ]
            ]);

        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno en el servidor durante el login.", "error" => $e->getMessage()]);
        }
    }

    public function updateProfile($id, $data, $tokenData) {
        if (($tokenData['userId'] ?? '') !== $id && ($tokenData['role'] ?? '') !== 'admin') {
            header("HTTP/1.1 403 Forbidden");
            echo json_encode(["message" => "Acceso denegado."]);
            return;
        }

        try {
            $userStmt = $this->db->prepare("SELECT id, username, email, role, zone, age FROM users WHERE id = :id LIMIT 1");
            $userStmt->bindParam(':id', $id);
            $userStmt->execute();
            $user = $userStmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Usuario no encontrado."]);
                return;
            }

            $username = isset($data['username']) ? trim($data['username']) : $user['username'];
            $email = isset($data['email']) ? trim($data['email']) : $user['email'];
            $zone = isset($data['zone']) ? trim($data['zone']) : $user['zone'];
            $age = isset($data['age']) ? (int)$data['age'] : (int)$user['age'];

            if ($age < 18) {
                header("HTTP/1.1 400 Bad Request");
                echo json_encode(["message" => "La edad mínima permitida es 18 años."]);
                return;
            }

            $query = "UPDATE users SET username = :username, email = :email, zone = :zone, age = :age WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':username', $username);
            $stmt->bindParam(':email', $email);
            $stmt->bindParam(':zone', $zone);
            $stmt->bindParam(':age', $age, PDO::PARAM_INT);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            header("HTTP/1.1 200 OK");
            echo json_encode([
                "id" => $id,
                "username" => $username,
                "email" => $email,
                "role" => $user['role'],
                "zone" => $zone,
                "age" => $age
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error actualizando usuario.", "error" => $e->getMessage()]);
        }
    }

    public function deleteProfile($id, $tokenData) {
        if (($tokenData['userId'] ?? '') !== $id && ($tokenData['role'] ?? '') !== 'admin') {
            header("HTTP/1.1 403 Forbidden");
            echo json_encode(["message" => "Acceso denegado."]);
            return;
        }

        try {
            $stmt = $this->db->prepare("DELETE FROM users WHERE id = :id");
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            header("HTTP/1.1 200 OK");
            echo json_encode(["message" => "Usuario eliminado."]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error eliminando usuario.", "error" => $e->getMessage()]);
        }
    }
}
?>