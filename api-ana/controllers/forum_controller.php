<?php
// api/controllers/forum_controller.php

class ForumController {
    private $db;

    public function __construct($dbConnection) {
        $this->db = $dbConnection;
    }

    // Helper interno para validar el tamaño y formato de múltiples imágenes Base64
    private function validateAndPrepareImages($images) {
        $maxImages = 3;
        $maxImageBytes = 5 * 1024 * 1024; // 5MB
        $maxTotalBytes = 15 * 1024 * 1024; // 15MB

        if (!is_array($images)) return [];
        if (count($images) > $maxImages) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Máximo $maxImages imágenes permitidas."]);
            exit;
        }

        $totalBytes = 0;
        foreach ($images as $img) {
            if (!preg_match('/^data:image\/[a-zA-Z0-9.+-]+;base64,/', $img)) {
                header("HTTP/1.1 400 Bad Request");
                echo json_encode(["message" => "Formato de imagen inválido. Se esperan Data URLs."]);
                exit;
            }

            // Calcular tamaño exacto de bytes decodificando la sección base64
            $parts = explode(',', $img);
            $imgBytes = strlen(base64_decode($parts[1]));

            if ($imgBytes === 0) {
                header("HTTP/1.1 400 Bad Request");
                echo json_encode(["message" => "Imagen inválida o corrupta."]);
                exit;
            }
            if ($imgBytes > $maxImageBytes) {
                header("HTTP/1.1 400 Bad Request");
                echo json_encode(["message" => "Cada imagen debe ser menor a 5MB."]);
                exit;
            }
            $totalBytes += $imgBytes;
        }

        if ($totalBytes > $maxTotalBytes) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "El tamaño total de las imágenes excede los 15MB."]);
            exit;
        }

        return $images;
    }

    // 1. OBTENER TODOS LOS HILOS CON CONTEO DE RESPUESTAS -> GET /api/forum/threads
    public function getThreads() {
        try {
            $query = "SELECT t.id, t.title, t.content, t.images, t.createdAt, 
                             u.id as userId, u.username, u.role,
                             (SELECT COUNT(*) FROM forum_posts WHERE threadId = t.id) as replyCount
                      FROM forum_threads t
                      LEFT JOIN users u ON t.userId = u.id
                      ORDER BY t.createdAt DESC";
            
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

            $threads = [];
            foreach ($rows as $row) {
                $threads[] = [
                    "id" => $row['id'],
                    "title" => $row['title'],
                    "content" => $row['content'],
                    "images" => json_decode($row['images'] ?? '[]') ?? [],
                    "createdAt" => $row['createdAt'],
                    "replyCount" => (int)$row['replyCount'],
                    "user" => [
                        "id" => $row['userId'],
                        "username" => $row['username'],
                        "role" => $row['role']
                    ]
                ];
            }

            header("HTTP/1.1 200 OK");
            echo json_encode($threads);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al cargar el foro.", "error" => $e->getMessage()]);
        }
    }

    // 2. CREAR UN NUEVO HILO -> POST /api/forum/threads
    public function createThread($data) {
        if (empty($data['title']) || empty($data['content']) || empty($data['userId'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "Faltan datos obligatorios."]);
            return;
        }

        $images = isset($data['images']) ? $this->validateAndPrepareImages($data['images']) : [];
        $imagesJson = json_encode($images);

        try {
            // Verificar si el usuario existe
            $uStmt = $this->db->prepare("SELECT id, username, role FROM users WHERE id = :id LIMIT 1");
            $uStmt->bindParam(':id', $data['userId']);
            $uStmt->execute();
            $user = $uStmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Usuario no encontrado."]);
                return;
            }

            $id = bin2hex(random_bytes(16)); // Generar UUID compatible alternativo si tu BD no lo autogenera, o dejarlo a cargo de la consulta
            $query = "INSERT INTO forum_threads (id, title, content, images, userId, createdAt) 
                      VALUES (UUID(), :title, :content, :images, :userId, NOW())";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':title', $data['title']);
            $stmt->bindParam(':content', $data['content']);
            $stmt->bindParam(':images', $imagesJson);
            $stmt->bindParam(':userId', $data['userId']);
            $stmt->execute();

            header("HTTP/1.1 201 Created");
            echo json_encode([
                "title" => $data['title'],
                "content" => $data['content'],
                "images" => $images,
                "replyCount" => 0,
                "user" => [
                    "id" => $user['id'],
                    "username" => $user['username'],
                    "role" => $user['role']
                ]
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al crear el hilo.", "error" => $e->getMessage()]);
        }
    }

    // 3. OBTENER UN HILO CON SUS RESPUESTAS -> GET /api/forum/threads/:id
    public function getThreadById($id) {
        try {
            // Cargar el hilo principal
            $tQuery = "SELECT t.*, u.username, u.role FROM forum_threads t 
                       LEFT JOIN users u ON t.userId = u.id WHERE t.id = :id LIMIT 1";
            $tStmt = $this->db->prepare($tQuery);
            $tStmt->bindParam(':id', $id);
            $tStmt->execute();
            $thread = $tStmt->fetch(PDO::FETCH_ASSOC);

            if (!$thread) {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Hilo no encontrado"]);
                return;
            }

            // Cargar los comentarios asociados (Posts)
            $pQuery = "SELECT p.id, p.content, p.images, p.createdAt, u.id as userId, u.username, u.role 
                       FROM forum_posts p 
                       LEFT JOIN users u ON p.userId = u.id 
                       WHERE p.threadId = :id ORDER BY p.createdAt ASC";
            $pStmt = $this->db->prepare($pQuery);
            $pStmt->bindParam(':id', $id);
            $pStmt->execute();
            $postsRows = $pStmt->fetchAll(PDO::FETCH_ASSOC);

            $posts = [];
            foreach ($postsRows as $pRow) {
                $posts[] = [
                    "id" => $pRow['id'],
                    "content" => $pRow['content'],
                    "images" => json_decode($pRow['images'] ?? '[]') ?? [],
                    "createdAt" => $pRow['createdAt'],
                    "user" => [
                        "id" => $pRow['userId'],
                        "username" => $pRow['username'],
                        "role" => $pRow['role']
                    ]
                ];
            }

            header("HTTP/1.1 200 OK");
            echo json_encode([
                "id" => $thread['id'],
                "title" => $thread['title'],
                "content" => $thread['content'],
                "images" => json_decode($thread['images'] ?? '[]') ?? [],
                "createdAt" => $thread['createdAt'],
                "user" => [
                    "id" => $thread['userId'],
                    "username" => $thread['username'],
                    "role" => $thread['role']
                ],
                "posts" => $posts
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al abrir el hilo.", "error" => $e->getMessage()]);
        }
    }

    // 4. RESPONDER A UN HILO (COMENTAR) -> POST /api/forum/threads/:id/posts
    public function createPost($threadId, $data) {
        if (empty($data['content']) || empty($data['userId'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "El comentario no puede estar vacío."]);
            return;
        }

        $images = isset($data['images']) ? $this->validateAndPrepareImages($data['images']) : [];
        $imagesJson = json_encode($images);

        try {
            $uStmt = $this->db->prepare("SELECT id, username, role FROM users WHERE id = :id LIMIT 1");
            $uStmt->bindParam(':id', $data['userId']);
            $uStmt->execute();
            $user = $uStmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Usuario no encontrado."]);
                return;
            }

            $query = "INSERT INTO forum_posts (id, content, images, userId, threadId, createdAt) 
                      VALUES (UUID(), :content, :images, :userId, :threadId, NOW())";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':content', $data['content']);
            $stmt->bindParam(':images', $imagesJson);
            $stmt->bindParam(':userId', $data['userId']);
            $stmt->bindParam(':threadId', $threadId);
            $stmt->execute();

            // Calcular conteo actual de respuestas del hilo para actualizar la UI del Frontend
            $cStmt = $this->db->prepare("SELECT COUNT(*) FROM forum_posts WHERE threadId = :threadId");
            $cStmt->bindParam(':threadId', $threadId);
            $cStmt->execute();
            $replyCount = $cStmt->fetchColumn();

            header("HTTP/1.1 201 Created");
            echo json_encode([
                "content" => $data['content'],
                "images" => $images,
                "user" => [
                    "id" => $user['id'],
                    "username" => $user['username'],
                    "role" => $user['role']
                ],
                "threadId" => $threadId,
                "replyCount" => (int)$replyCount
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al añadir respuesta.", "error" => $e->getMessage()]);
        }
    }

    // 5. ELIMINAR UN COMENTARIO -> DELETE /api/forum/posts/:id
    public function deletePost($id) {
        try {
            // Obtener el threadId antes de borrar para actualizar contadores
            $tStmt = $this->db->prepare("SELECT threadId FROM forum_posts WHERE id = :id LIMIT 1");
            $tStmt->bindParam(':id', $id);
            $tStmt->execute();
            $threadId = $tStmt->fetchColumn();

            $query = "DELETE FROM forum_posts WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                $cStmt = $this->db->prepare("SELECT COUNT(*) FROM forum_posts WHERE threadId = :threadId");
                $cStmt->bindParam(':threadId', $threadId);
                $cStmt->execute();
                $replyCount = $cStmt->fetchColumn();

                header("HTTP/1.1 200 OK");
                echo json_encode([
                    "message" => "Comentario eliminado con éxito.",
                    "threadId" => $threadId,
                    "replyCount" => (int)$replyCount
                ]);
            } else {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "El comentario no existe."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al borrar comentario.", "error" => $e->getMessage()]);
        }
    }

    // 6. ACTUALIZAR UN COMENTARIO PROPIO -> PUT /api/forum/posts/:id
    public function updatePost($id, $data) {
        if (empty($data['content']) && (!isset($data['images']) || !is_array($data['images']))) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "El contenido no puede estar vacío."]);
            return;
        }

        try {
            $postStmt = $this->db->prepare("SELECT id, content, images, userId FROM forum_posts WHERE id = :id LIMIT 1");
            $postStmt->bindParam(':id', $id);
            $postStmt->execute();
            $post = $postStmt->fetch(PDO::FETCH_ASSOC);

            if (!$post) {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "El comentario no existe."]);
                return;
            }

            $content = $data['content'] ?? $post['content'];
            $images = isset($data['images']) ? $this->validateAndPrepareImages($data['images']) : json_decode($post['images'] ?? '[]') ?? [];
            $imagesJson = json_encode($images);

            $query = "UPDATE forum_posts SET content = :content, images = :images WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':content', $content);
            $stmt->bindParam(':images', $imagesJson);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            header("HTTP/1.1 200 OK");
            echo json_encode([
                "id" => $id,
                "content" => $content,
                "images" => $images,
                "createdAt" => null,
                "user" => ["id" => $post['userId']]
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al editar el comentario.", "error" => $e->getMessage()]);
        }
    }

    // 7. ACTUALIZAR UN HILO (AUTOR O ADMIN) -> PUT /api/forum/threads/:id
    public function updateThread($id, $data, $userToken) {
        if (empty($data['title']) || empty($data['content'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "El título y el contenido no pueden estar vacíos."]);
            return;
        }

        try {
            $threadStmt = $this->db->prepare("SELECT id, title, content, images, userId FROM forum_threads WHERE id = :id LIMIT 1");
            $threadStmt->bindParam(':id', $id);
            $threadStmt->execute();
            $thread = $threadStmt->fetch(PDO::FETCH_ASSOC);

            if (!$thread) {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Hilo no encontrado."]);
                return;
            }

            if ($thread['userId'] !== $userToken['userId'] && ($userToken['role'] ?? '') !== 'admin') {
                header("HTTP/1.1 403 Forbidden");
                echo json_encode(["message" => "Acceso denegado. Permisos insuficientes."]);
                return;
            }

            $images = isset($data['images']) ? $this->validateAndPrepareImages($data['images']) : json_decode($thread['images'] ?? '[]') ?? [];
            $imagesJson = json_encode($images);

            $query = "UPDATE forum_threads SET title = :title, content = :content, images = :images WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':title', $data['title']);
            $stmt->bindParam(':content', $data['content']);
            $stmt->bindParam(':images', $imagesJson);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            header("HTTP/1.1 200 OK");
            echo json_encode([
                "id" => $id,
                "title" => $data['title'],
                "content" => $data['content'],
                "images" => $images
            ]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al editar el hilo.", "error" => $e->getMessage()]);
        }
    }

    // 8. ELIMINAR UN HILO (AUTOR O ADMIN) -> DELETE /api/forum/threads/:id
    public function deleteThread($id, $userToken) {
        try {
            $tStmt = $this->db->prepare("SELECT userId FROM forum_threads WHERE id = :id LIMIT 1");
            $tStmt->bindParam(':id', $id);
            $tStmt->execute();
            $authorId = $tStmt->fetchColumn();

            if (!$authorId) {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Hilo no encontrado."]);
                return;
            }

            // SEGURIDAD: Validar que sea el creador original o un Admin de campaña
            if ($authorId !== $userToken['userId'] && $userToken['role'] !== 'admin') {
                header("HTTP/1.1 403 Forbidden");
                echo json_encode(["message" => "Acceso denegado. Permisos insuficientes."]);
                return;
            }

            // Borrar el hilo (MariaDB ejecutará CASCADE eliminando los posts hijos de forma automática)
            $query = "DELETE FROM forum_threads WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            header("HTTP/1.1 200 OK");
            echo json_encode(["message" => "Hilo eliminado con éxito."]);
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno al eliminar el hilo.", "error" => $e->getMessage()]);
        }
    }
}
?>