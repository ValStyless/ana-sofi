<?php
// api-ana/index.php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 200 OK");
    exit;
}

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/helpers/jwt_helper.php';
require_once __DIR__ . '/controllers/proposal_controller.php';
require_once __DIR__ . '/controllers/auth_controller.php';
require_once __DIR__ . '/controllers/gallery_controller.php';
require_once __DIR__ . '/controllers/survey_controller.php';
require_once __DIR__ . '/controllers/forum_controller.php';
require_once __DIR__ . '/controllers/admin_controller.php';

// Inicializar base de datos y controladores
$database = new Database();
$db = $database->getConnection();
$proposalController = new ProposalController($db);
$authController = new AuthController($db);
$galleryController = new GalleryController($db);
$surveyController = new SurveyController($db);
$forumController = new ForumController($db);
$adminController = new AdminController($db);

// =========================================================
// SISTEMA DE ENRUTADO HÍBRIDO ULTRA-ROBUSTO PARA IONOS
// =========================================================
$route = isset($_GET['_url_path_']) ? $_GET['_url_path_'] : '';

// Método de respaldo 1: FastCGI Path Info
if (empty($route) && !empty($_SERVER['PATH_INFO'])) {
    $route = $_SERVER['PATH_INFO'];
}

// Método de respaldo 2: Recorte directo de REQUEST_URI
if (empty($route)) {
    $requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $apiPos = strpos($requestUri, '/api/');
    if ($apiPos !== false) {
        $route = substr($requestUri, $apiPos + 5); // Corta todo lo que esté antes de "/api/"
    } else {
        $route = $requestUri;
    }
}

$route = trim($route, '/');
// =========================================================

$method = $_SERVER['REQUEST_METHOD'];
ini_set('memory_limit', '256M');
$inputData = json_decode(file_get_contents("php://input"), true) ?? [];

function getDecodedToken() {
    $authHeader = '';

    if (function_exists('getallheaders')) {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    }

    if (empty($authHeader)) {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['Authorization'] ?? '';
    }

    if (empty($authHeader)) {
        $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    }

    $authHeader = trim((string) $authHeader);

    if (preg_match('/^Bearer\s+(.+)$/i', $authHeader, $matches)) {
        $token = trim($matches[1]);
    } else {
        $token = $authHeader;
    }

    if (empty($token)) {
        header("HTTP/1.1 401 Unauthorized");
        echo json_encode(["message" => "No autorizado. Token requerido."]);
        exit;
    }

    $decodedJson = JWTHelper::decode($token);
    $user = json_decode($decodedJson, true);
    if (!$user) {
        header("HTTP/1.1 401 Unauthorized");
        echo json_encode(["message" => "Token inválido o expirado."]);
        exit;
    }
    return $user;
}

function validateAdminGuard() {
    $user = getDecodedToken();
    if (($user['role'] ?? '') !== 'admin') {
        header("HTTP/1.1 403 Forbidden");
        echo json_encode(["message" => "Acceso Denegado. Se requieren credenciales de administrador."]);
        exit;
    }
    return $user;
}

switch (true) {
    case ($route === '' && $method === 'GET'):
        echo json_encode(["message" => "API de Ana Sofia (Backend PHP 100% Migrado y Operativo)"]);
        break;

    case ($route === 'admin/stats' && $method === 'GET'):
        validateAdminGuard();
        $adminController->getDashboardStats();
        break;

    case ($route === 'admin/users' && $method === 'GET'):
        validateAdminGuard();
        $adminController->getUsers($_GET);
        break;

    case (preg_match('/^admin\/users\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'PUT'):
        validateAdminGuard();
        $adminController->updateUser($matches[1], $inputData);
        break;

    case (preg_match('/^admin\/users\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'DELETE'):
        validateAdminGuard();
        $adminController->deleteUser($matches[1]);
        break;

    case ($route === 'admin/uploads' && $method === 'POST'):
        validateAdminGuard();
        $adminController->uploadMedia($inputData);
        break;

    case (($route === 'forum' || $route === 'forum/threads') && $method === 'GET'):
        $forumController->getThreads();
        break;

    case ($route === 'forum/threads' && $method === 'POST'):
        $forumController->createThread($inputData);
        break;

    case (preg_match('/^forum\/threads\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'GET'):
        $forumController->getThreadById($matches[1]);
        break;

    case (preg_match('/^forum\/threads\/([a-z0-9\-]+)\/posts$/i', $route, $matches) && $method === 'POST'):
        $forumController->createPost($matches[1], $inputData);
        break;

    case (preg_match('/^forum\/posts\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'PUT'):
        getDecodedToken();
        $forumController->updatePost($matches[1], $inputData);
        break;

    case (preg_match('/^forum\/posts\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'DELETE'):
        getDecodedToken();
        $forumController->deletePost($matches[1]);
        break;

    case (preg_match('/^forum\/threads\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'PUT'):
        $tokenData = getDecodedToken();
        $forumController->updateThread($matches[1], $inputData, $tokenData);
        break;

    case (preg_match('/^forum\/threads\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'DELETE'):
        $tokenData = getDecodedToken();
        $forumController->deleteThread($matches[1], $tokenData);
        break;

    case (($route === 'survey' || $route === 'misc/survey') && $method === 'POST'):
        $surveyController->submitSurvey($inputData);
        break;

    case (($route === 'survey/counts' || $route === 'misc/survey/counts') && $method === 'GET'):
        $surveyController->getSurveyCounts();
        break;

    case (($route === 'survey' || $route === 'misc/survey') && $method === 'GET'):
        validateAdminGuard();
        $surveyController->getSurveyResults();
        break;

    case ($route === 'gallery' && $method === 'GET'):
        $galleryController->getImagesBySection($_GET);
        break;

    case ($route === 'gallery' && $method === 'POST'):
        validateAdminGuard();
        $galleryController->uploadImage($inputData);
        break;

    case (preg_match('/^gallery\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'DELETE'):
        validateAdminGuard();
        $galleryController->deleteImage($matches[1]);
        break;

    case ($route === 'auth/register' && $method === 'POST'):
        $authController->register($inputData);
        break;

    case ($route === 'auth/login' && $method === 'POST'):
        $authController->login($inputData);
        break;

    case (preg_match('/^users\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'PUT'):
        $tokenData = getDecodedToken();
        $userId = $matches[1];
        $userController = new AuthController($db);
        $userController->updateProfile($userId, $inputData, $tokenData);
        break;

    case (preg_match('/^users\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'DELETE'):
        $tokenData = getDecodedToken();
        $userId = $matches[1];
        $userController = new AuthController($db);
        $userController->deleteProfile($userId, $tokenData);
        break;

    case ($route === 'proposals' && $method === 'POST'):
        $proposalController->create($inputData);
        break;

    case ($route === 'proposals' && $method === 'GET'):
        validateAdminGuard();
        $proposalController->getAll($_GET);
        break;

    case (preg_match('/^proposals\/([a-z0-9\-]+)\/status$/i', $route, $matches) && $method === 'PATCH'):
        validateAdminGuard();
        $proposalController->updateStatus($matches[1], $inputData);
        break;

    case (preg_match('/^proposals\/([a-z0-9\-]+)$/i', $route, $matches) && $method === 'DELETE'):
        validateAdminGuard();
        $proposalController->delete($matches[1]);
        break;

    default:
        header("HTTP/1.1 404 Not Found");
        echo json_encode(["message" => "Endpoint no encontrado en el servidor PHP."]);
        break;
}
?>