<?php
/**
 * Autoniex Direct Contact Brief Mailer (Hostinger LiteSpeed / Apache PHP)
 * Sends multipart (plain text + HTML) contact briefs directly to info@autoniex.com.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed. Please submit the form using POST.'
    ]);
    exit;
}

// Optional origin guard against cross-site abuse
$allowedHosts = ['autoniex.com', 'www.autoniex.com', 'localhost', '127.0.0.1'];
if (!empty($_SERVER['HTTP_ORIGIN'])) {
    $originHost = parse_url($_SERVER['HTTP_ORIGIN'], PHP_URL_HOST);
    if ($originHost && !in_array(strtolower($originHost), $allowedHosts, true)) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => 'Unauthorized origin.'
        ]);
        exit;
    }
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot spam trap — pretend success for bots without sending mail
if (!empty($data['website_url'])) {
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your brief has been received.'
    ]);
    exit;
}

function clean_text($value, $maxLen = 2000) {
    $str = is_string($value) ? trim($value) : '';
    if (function_exists('mb_substr')) {
        return mb_substr($str, 0, $maxLen, 'UTF-8');
    }
    return substr($str, 0, $maxLen);
}

function clean_header($value, $maxLen = 200) {
    $str = clean_text($value, $maxLen);
    return str_replace(["\r", "\n", "\0", '<', '>'], ' ', $str);
}

$name    = clean_header($data['name'] ?? '', 120);
$email   = clean_header($data['email'] ?? '', 160);
$company = clean_header($data['company'] ?? '', 160);
$phone   = clean_header($data['phone'] ?? '', 60);
$service = clean_header($data['service'] ?? '', 120);
$model   = clean_header($data['engagement_model'] ?? '', 120);
$budget  = clean_header($data['budget'] ?? '', 80);
$details = clean_text($data['project_details'] ?? '', 5000);
$consent = !empty($data['privacy_consent']);

if ($name === '' || $email === '' || $details === '') {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please fill in your name, email address, and project details.'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please enter a valid email address.'
    ]);
    exit;
}

if (!$consent) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please check the privacy consent box before sending your brief.'
    ]);
    exit;
}

$to      = 'info@autoniex.com';
$subject = 'New Autoniex Brief: ' . $name . ($company !== '' ? ' (' . $company . ')' : '');
$safeSub = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$safeName = '=?UTF-8?B?' . base64_encode($name) . '?=';

$val = function ($s) {
    return $s !== '' ? $s : 'Not specified';
};

$e = function ($s) use ($val) {
    return htmlspecialchars($val($s), ENT_QUOTES, 'UTF-8');
};

$submittedAt = gmdate('Y-m-d H:i') . ' UTC';
$boundary    = 'autoniex_' . bin2hex(random_bytes(12));
$messageId   = '<' . bin2hex(random_bytes(16)) . '@autoniex.com>';

// Plain-text version (important for inbox placement)
$textBody = "New Autoniex Project Brief\n"
    . "Submitted: {$submittedAt}\n\n"
    . "Full Name: {$val($name)}\n"
    . "Business Email: {$val($email)}\n"
    . "Company / Trade: {$val($company)}\n"
    . "Phone / WhatsApp: {$val($phone)}\n"
    . "Service Needed: {$val($service)}\n"
    . "Engagement Model: {$val($model)}\n"
    . "Target Budget: {$val($budget)}\n"
    . "Privacy Consent: Agreed to be contacted about enquiry\n\n"
    . "Project Details:\n{$details}\n\n"
    . "Reply directly to this email to respond to {$name}.";

// HTML version
$htmlBody = '<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Autoniex Project Brief</title></head>
<body style="font-family: Arial, sans-serif; color: #111827; background: #f8faf7; padding: 20px; margin: 0;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 24px;">
    <h2 style="margin: 0 0 6px; color: #0f1712; font-size: 20px;">New Autoniex Project Brief</h2>
    <p style="margin: 0 0 18px; font-size: 13px; color: #4b5563;">Submitted from autoniex.com &middot; ' . $e($submittedAt) . '</p>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; width: 36%; background: #f9fafb;">Full Name</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;">' . $e($name) . '</td></tr>
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; background: #f9fafb;">Business Email</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;"><a href="mailto:' . $e($email) . '">' . $e($email) . '</a></td></tr>
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; background: #f9fafb;">Company / Trade</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;">' . $e($company) . '</td></tr>
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; background: #f9fafb;">Phone / WhatsApp</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;">' . $e($phone) . '</td></tr>
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; background: #f9fafb;">Service Needed</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;">' . $e($service) . '</td></tr>
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; background: #f9fafb;">Engagement Model</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;">' . $e($model) . '</td></tr>
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; background: #f9fafb;">Target Budget</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;">' . $e($budget) . '</td></tr>
      <tr><td style="padding: 8px 10px; border: 1px solid #e5e7eb; font-weight: bold; background: #f9fafb;">Privacy Consent</td><td style="padding: 8px 10px; border: 1px solid #e5e7eb;">Agreed to be contacted about enquiry</td></tr>
    </table>
    <div style="margin-top: 18px; padding: 14px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;">
      <p style="margin: 0 0 6px; font-weight: bold; font-size: 13px; color: #374151;">Project Details:</p>
      <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">' . nl2br(htmlspecialchars($details, ENT_QUOTES, 'UTF-8')) . '</p>
    </div>
    <p style="margin: 14px 0 0; font-size: 12px; color: #6b7280;">Reply directly to this email to respond to ' . $e($name) . '.</p>
  </div>
</body>
</html>';

$body = "--{$boundary}\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: 8bit\r\n\r\n"
    . $textBody . "\r\n\r\n"
    . "--{$boundary}\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: 8bit\r\n\r\n"
    . $htmlBody . "\r\n\r\n"
    . "--{$boundary}--\r\n";

$headers = [
    'Date: ' . gmdate('D, d M Y H:i:s') . ' +0000',
    'Message-ID: ' . $messageId,
    'MIME-Version: 1.0',
    'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    'From: Autoniex Website <info@autoniex.com>',
    'Sender: info@autoniex.com',
    'Reply-To: ' . $safeName . ' <' . $email . '>',
];

$sent = @mail($to, $safeSub, $body, implode("\r\n", $headers), '-f info@autoniex.com');
if (!$sent) {
    $sent = @mail($to, $safeSub, $body, implode("\r\n", $headers));
}

if ($sent) {
    echo json_encode([
        'success' => true,
        'message' => 'Your brief has been delivered directly to info@autoniex.com.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server mail delivery failed. Please try again or email info@autoniex.com directly.'
    ]);
}
