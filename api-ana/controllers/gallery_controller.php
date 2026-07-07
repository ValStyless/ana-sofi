<?php
// api/controllers/gallery_controller.php

class GalleryController {
    private $db;

    public function __construct($dbConnection) {
        $this->db = $dbConnection;
    }

    // 1. SUBIR O REEMPLAZAR IMAGEN EN UN SLOT -> POST /api/gallery
    public function uploadImage($data) {
        if (empty($data['section']) || empty($data['imageBase64'])) {
            header("HTTP/1.1 400 Bad Request");
            echo json_encode(["message" => "La sección y la imagen son obligatorias."]);
            return;
        }

        $normalizedSection = strtolower(trim($data['section']));
        $imageBase64 = $data['imageBase64'];

        // PROTOCOLO DE SLOTS FIJOS (Definido exactamente igual a tu Node.js)
        $fixedSections = [
            'hero', 'sobre_mi', 'albeh_alliance',
            'propuesta_1', 'propuesta_2', 'propuesta_3', 
            'valor_1', 'valor_2', 'valor_3', 'valor_4', 'valor_5', 'valor_6',
            'actividad_1', 'actividad_2', 'actividad_3', 'actividad_4', 'actividad_5', 'actividad_6'
        ];

        try {
            // Si la sección es un slot fijo, revisamos si ya existe para REEMPLAZARLA
            if (in_array($normalizedSection, $fixedSections)) {
                $checkQuery = "SELECT id FROM gallery WHERE section = :section LIMIT 1";
                $checkStmt = $this->db->prepare($checkQuery);
                $checkStmt->bindParam(':section', $normalizedSection);
                $checkStmt->execute();

                if ($checkStmt->rowCount() > 0) {
                    $existing = $checkStmt->fetch(PDO::FETCH_ASSOC);
                    $existingId = $existing['id'];

                    // El slot ya está ocupado: actualizamos los datos para no duplicar filas
                    $updateQuery = "UPDATE gallery SET imageBase64 = :imageBase64 WHERE id = :id";
                    $updateStmt = $this->db->prepare($updateQuery);
                    $updateStmt->bindParam(':imageBase64', $imageBase64);
                    $updateStmt->bindParam(':id', $existingId);
                    $updateStmt->execute();

                    header("HTTP/1.1 200 OK");
                    echo json_encode([
                        "message" => "Slot de imagen actualizado con éxito",
                        "image" => ["id" => $existingId, "section" => $normalizedSection]
                    ]);
                    return;
                }
            }

            // Si el slot está vacío o es una sección dinámica, creamos el registro por primera vez
            $insertQuery = "INSERT INTO gallery (id, section, imageBase64, createdAt) 
                            VALUES (UUID(), :section, :imageBase64, NOW())";
            $insertStmt = $this->db->prepare($insertQuery);
            $insertStmt->bindParam(':section', $normalizedSection);
            $insertStmt->bindParam(':imageBase64', $imageBase64);
            $insertStmt->execute();

            header("HTTP/1.1 201 Created");
            echo json_encode([
                "message" => "Imagen guardada con éxito en el slot",
                "image" => ["section" => $normalizedSection]
            ]);

        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno del servidor al procesar la imagen.", "error" => $e->getMessage()]);
        }
    }

    // 2. OBTENER IMÁGENES FILTRADAS O COMPLETAS -> GET /api/gallery
    public function getImagesBySection($queryParams) {
        $section = isset($queryParams['section']) ? strtolower(trim($queryParams['section'])) : null;

        try {
            if (!$section) {
                // Si el frontend no especifica sección, mandamos absolutamente toda la galería
                $query = "SELECT id, section, imageBase64, createdAt FROM gallery ORDER BY createdAt DESC";
                $stmt = $this->db->prepare($query);
            } else {
                // Filtramos estrictamente por el slot solicitado
                $query = "SELECT id, section, imageBase64, createdAt FROM gallery WHERE section = :section ORDER BY createdAt DESC";
                $stmt = $this->db->prepare($query);
                $stmt->bindParam(':section', $section);
            }

            $stmt->execute();
            $images = $stmt->fetchAll(PDO::FETCH_ASSOC);

            header("HTTP/1.1 200 OK");
            echo json_encode($images);

        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error interno del servidor al cargar las imágenes.", "error" => $e->getMessage()]);
        }
    }

    // 3. ELIMINAR UNA IMAGEN POR ID -> DELETE /api/gallery/:id
    public function deleteImage($id) {
        try {
            $query = "DELETE FROM gallery WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                header("HTTP/1.1 200 OK");
                echo json_encode(["message" => "Imagen eliminada correctamente."]);
            } else {
                header("HTTP/1.1 404 Not Found");
                echo json_encode(["message" => "Imagen no encontrada."]);
            }
        } catch (PDOException $e) {
            header("HTTP/1.1 500 Internal Server Error");
            echo json_encode(["message" => "Error al intentar eliminar la imagen.", "error" => $e->getMessage()]);
        }
    }
}
?>