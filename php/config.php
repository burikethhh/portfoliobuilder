<?php
/**
 * Portfolio Builder Configuration
 * 
 * This file contains configuration settings for the portfolio builder application.
 */

// Define base paths
define('BASE_PATH', dirname(__DIR__));
define('UPLOAD_PATH', BASE_PATH . '/assets/uploads/');
define('DATA_PATH', BASE_PATH . '/data/');
define('TEMPLATE_PATH', BASE_PATH . '/templates/');

// Upload settings
define('MAX_FILE_SIZE', 5 * 1024 * 1024); // 5MB
define('ALLOWED_IMAGE_TYPES', ['image/jpeg', 'image/png', 'image/gif', 'image/webp']);

// Database settings (if needed in future)
// define('DB_HOST', 'localhost');
// define('DB_NAME', 'portfolio_builder');
// define('DB_USER', 'root');
// define('DB_PASS', '');

// Application settings
define('APP_NAME', 'Portfolio Builder');
define('APP_VERSION', '2.0.0');

// Error reporting (set to false in production)
define('DEBUG_MODE', false);

if (DEBUG_MODE) {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', BASE_PATH . '/logs/error.log');
}

// Timezone
date_default_timezone_set('UTC');

// CORS settings
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

/**
 * Helper function to sanitize input
 */
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

/**
 * Helper function to send JSON response
 */
function json_response($data, $status_code = 200) {
    http_response_code($status_code);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit();
}

/**
 * Helper function to handle errors
 */
function handle_error($message, $code = 400) {
    json_response([
        'success' => false,
        'error' => $message
    ], $code);
}

/**
 * Helper function to ensure directory exists
 */
function ensure_directory($path) {
    if (!file_exists($path)) {
        mkdir($path, 0755, true);
    }
}

// Ensure required directories exist
ensure_directory(UPLOAD_PATH);
ensure_directory(DATA_PATH);
?>
