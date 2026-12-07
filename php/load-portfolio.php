<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

// Configuration
$dataDir = '../data/';

// Get portfolio ID from query parameter
$portfolioId = isset($_GET['id']) ? $_GET['id'] : null;

if (!$portfolioId) {
    echo json_encode([
        'success' => false,
        'message' => 'No portfolio ID provided'
    ]);
    exit;
}

try {
    // Strictly sanitize the portfolio ID (no dots / path traversal)
    $portfolioId = basename($portfolioId);
    if (!preg_match('/^[a-zA-Z0-9_-]{4,64}$/', $portfolioId)) {
        throw new Exception('Invalid portfolio ID');
    }

    $realBase = realpath($dataDir);
    if ($realBase === false) {
        throw new Exception('Data directory unavailable');
    }

    // Build and verify contained file path
    $filename = $realBase . DIRECTORY_SEPARATOR . $portfolioId . '.json';
    if (!file_exists($filename) || strpos(realpath($filename), $realBase . DIRECTORY_SEPARATOR) !== 0) {
        throw new Exception('Portfolio not found');
    }
    
    // Read the portfolio data
    $data = file_get_contents($filename);
    
    if ($data === false) {
        throw new Exception('Failed to read portfolio data');
    }
    
    // Validate JSON
    $portfolioData = json_decode($data, true);
    if ($portfolioData === null) {
        throw new Exception('Invalid portfolio data');
    }
    
    // Return success response
    echo json_encode([
        'success' => true,
        'data' => $portfolioData
    ]);
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>
