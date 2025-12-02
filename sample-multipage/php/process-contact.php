<?php
/**
 * Contact Form Handler
 * This PHP script processes the contact form submission
 * 
 * For Elective 1 - Scripting Languages
 * Demonstrates PHP form handling, validation, and response
 */

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// Initialize response array
$response = [
    'success' => false,
    'message' => '',
    'errors' => []
];

// Check if form was submitted via POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Invalid request method. Please use the contact form.';
    echo json_encode($response);
    exit;
}

// Get and sanitize form data
$name = isset($_POST['name']) ? trim(htmlspecialchars($_POST['name'])) : '';
$email = isset($_POST['email']) ? trim(filter_var($_POST['email'], FILTER_SANITIZE_EMAIL)) : '';
$phone = isset($_POST['phone']) ? trim(htmlspecialchars($_POST['phone'])) : '';
$subject = isset($_POST['subject']) ? trim(htmlspecialchars($_POST['subject'])) : '';
$message = isset($_POST['message']) ? trim(htmlspecialchars($_POST['message'])) : '';

// Validation
$errors = [];

// Validate name
if (empty($name)) {
    $errors['name'] = 'Name is required.';
} elseif (strlen($name) < 2) {
    $errors['name'] = 'Name must be at least 2 characters long.';
} elseif (strlen($name) > 100) {
    $errors['name'] = 'Name must be less than 100 characters.';
}

// Validate email
if (empty($email)) {
    $errors['email'] = 'Email is required.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid email address.';
}

// Validate phone (optional, but if provided, must be valid)
if (!empty($phone)) {
    // Remove all non-numeric characters except + for country code
    $cleanPhone = preg_replace('/[^0-9+]/', '', $phone);
    if (strlen($cleanPhone) < 10 || strlen($cleanPhone) > 15) {
        $errors['phone'] = 'Please enter a valid phone number.';
    }
}

// Validate subject
$validSubjects = ['inquiry', 'project', 'feedback', 'other'];
if (empty($subject)) {
    $errors['subject'] = 'Please select a subject.';
} elseif (!in_array($subject, $validSubjects)) {
    $errors['subject'] = 'Please select a valid subject.';
}

// Validate message
if (empty($message)) {
    $errors['message'] = 'Message is required.';
} elseif (strlen($message) < 10) {
    $errors['message'] = 'Message must be at least 10 characters long.';
} elseif (strlen($message) > 500) {
    $errors['message'] = 'Message must be less than 500 characters.';
}

// If there are validation errors, return them
if (!empty($errors)) {
    $response['errors'] = $errors;
    $response['message'] = 'Please correct the errors in the form.';
    echo json_encode($response);
    exit;
}

// Map subject to readable format
$subjectMap = [
    'inquiry' => 'General Inquiry',
    'project' => 'Project Collaboration',
    'feedback' => 'Feedback',
    'other' => 'Other'
];
$readableSubject = isset($subjectMap[$subject]) ? $subjectMap[$subject] : $subject;

// Process the form (you can add email sending or database storage here)
// For demonstration, we'll save to a file

// Create messages directory if it doesn't exist
$messagesDir = __DIR__ . '/messages';
if (!is_dir($messagesDir)) {
    mkdir($messagesDir, 0755, true);
}

// Create a unique filename with timestamp
$timestamp = date('Y-m-d_H-i-s');
$filename = $messagesDir . '/message_' . $timestamp . '_' . uniqid() . '.txt';

// Format the message content
$content = "=================================\n";
$content .= "CONTACT FORM SUBMISSION\n";
$content .= "=================================\n\n";
$content .= "Date/Time: " . date('F j, Y, g:i a') . "\n\n";
$content .= "SENDER INFORMATION:\n";
$content .= "-------------------\n";
$content .= "Name: " . $name . "\n";
$content .= "Email: " . $email . "\n";
if (!empty($phone)) {
    $content .= "Phone: " . $phone . "\n";
}
$content .= "\nSUBJECT:\n";
$content .= "--------\n";
$content .= $readableSubject . "\n";
$content .= "\nMESSAGE:\n";
$content .= "--------\n";
$content .= $message . "\n\n";
$content .= "=================================\n";

// Try to save the message
$saved = @file_put_contents($filename, $content);

if ($saved !== false) {
    $response['success'] = true;
    $response['message'] = 'Thank you, ' . $name . '! Your message has been received. I will get back to you soon!';
    
    // Log the submission (optional)
    $logFile = $messagesDir . '/submissions.log';
    $logEntry = date('Y-m-d H:i:s') . " | $name | $email | $readableSubject\n";
    @file_put_contents($logFile, $logEntry, FILE_APPEND);
} else {
    // Even if file save fails, we can still acknowledge the message
    // In a production environment, you might want to send an email instead
    $response['success'] = true;
    $response['message'] = 'Thank you for your message, ' . $name . '! I will get back to you soon.';
}

// Return the JSON response
echo json_encode($response);
?>
