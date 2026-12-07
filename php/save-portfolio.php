<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Configuration
$uploadDir = '../assets/uploads/';
$dataDir = '../data/';

// Create directories if they don't exist
if (!file_exists($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}
if (!file_exists($dataDir)) {
    mkdir($dataDir, 0755, true);
}

// Get the portfolio data
$portfolioData = isset($_POST['portfolioData']) ? $_POST['portfolioData'] : null;

if (!$portfolioData || strlen($portfolioData) > 5 * 1024 * 1024) {
    echo json_encode([
        'success' => false,
        'message' => 'No valid portfolio data provided'
    ]);
    exit;
}

try {
    // Decode the JSON data
    $data = json_decode($portfolioData, true);
    
    if ($data === null) {
        throw new Exception('Invalid JSON data');
    }
    
    // Generate a unique ID for this portfolio
    $portfolioId = uniqid('portfolio_', true);
    
    // Save the portfolio data
    $filename = $dataDir . $portfolioId . '.json';
    $saved = file_put_contents($filename, json_encode($data, JSON_PRETTY_PRINT));
    
    if ($saved === false) {
        throw new Exception('Failed to save portfolio data');
    }
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => 'Portfolio saved successfully',
        'portfolioId' => $portfolioId,
        'filename' => $filename
    ]);
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>
