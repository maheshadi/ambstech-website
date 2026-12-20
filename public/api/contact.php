<?php
/**
 * AMBSTech native InMotion PHP contact form handler.
 * Accepts POST from /contact, validates inputs, enforces rate limiting & anti-injection,
 * and delivers inquiries directly to salesinq@ambstech.com.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Same-origin check (when Origin or Referer header is provided)
$host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
$referer = (string)($_SERVER['HTTP_REFERER'] ?? '');
$checkUrl = $origin !== '' ? $origin : $referer;
if ($checkUrl !== '' && $host !== '') {
    $parsedHost = strtolower((string)(parse_url($checkUrl, PHP_URL_HOST) ?? ''));
    $hostOnly = preg_replace('/:\d+$/', '', $host);
    if ($parsedHost !== '' && $parsedHost !== $hostOnly) {
        respond(403, ['ok' => false, 'error' => 'Cross-origin submission rejected.']);
    }
}

// Honeypot trap (silently succeed for bots)
if (trim((string)($_POST['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

// Per-IP rate limit: max 5 submissions per 15 minutes
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = sys_get_temp_dir() . '/ambstech_rl_' . hash('sha256', $ip) . '.json';
$now = time();
$window = 900; // 15 minutes
$maxRequests = 5;
$timestamps = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $timestamps = array_values(array_filter($decoded, static fn($t) => is_int($t) && ($now - $t) < $window));
    }
}
if (count($timestamps) >= $maxRequests) {
    respond(429, ['ok' => false, 'error' => 'Too many requests. Please wait a few minutes or email salesinq@ambstech.com.']);
}

// Strip header-injection characters from single-line fields
$cleanLine = static function (string $key, int $maxLen = 160): string {
    $val = trim((string)($_POST[$key] ?? ''));
    $val = str_replace(["\r", "\n", "\0"], ' ', $val);
    return mb_substr($val, 0, $maxLen);
};

$firstName = $cleanLine('first_name', 80);
$lastName  = $cleanLine('last_name', 80);
$email     = $cleanLine('email', 160);
$phone     = $cleanLine('phone', 40);
$company   = $cleanLine('company', 120);
$jobTitle  = $cleanLine('job_title', 100);
$orgType   = $cleanLine('org_type', 80);
$service   = $cleanLine('service', 120);
$country   = $cleanLine('country', 80);
$consent   = isset($_POST['consent']) && $_POST['consent'] !== '';
$message   = trim((string)($_POST['message'] ?? ''));
$message   = str_replace("\0", '', $message);
$message   = mb_substr($message, 0, 5000);

// Validate required fields
if (
    $firstName === '' ||
    $lastName === '' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $company === '' ||
    $orgType === '' ||
    $service === '' ||
    $country === '' ||
    mb_strlen($message) < 20 ||
    !$consent
) {
    respond(400, ['ok' => false, 'error' => 'Please complete all required fields with a valid email and at least 20 characters in your message.']);
}

$to = 'salesinq@ambstech.com';
$fromAddress = 'no-reply@ambstech.com';
$subject = sprintf('[AMBSTech Inquiry] %s — %s (%s)', $service, $company, $orgType);

$bodyLines = [
    'New website consultation request received on ' . ($host ?: 'ambstech.com'),
    str_repeat('=', 60),
    '',
    "Name:              {$firstName} {$lastName}",
    "Work Email:        {$email}",
    'Phone:             ' . ($phone !== '' ? $phone : '(not provided)'),
    "Company:           {$company}",
    'Job Title:         ' . ($jobTitle !== '' ? $jobTitle : '(not provided)'),
    "Organization Type: {$orgType}",
    "Service / Topic:   {$service}",
    "Country:           {$country}",
    '',
    'Project Details:',
    str_repeat('-', 60),
    $message,
    str_repeat('-', 60),
    '',
    'Submitted at (UTC): ' . gmdate('Y-m-d H:i:s') . ' UTC',
    'Source Host:        ' . ($host ?: 'unknown'),
];
$body = implode("\n", $bodyLines);

$headers = [
    "From: AMBSTech Website <{$fromAddress}>",
    "Reply-To: {$firstName} {$lastName} <{$email}>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: AMBSTech-Contact-Handler/1.0',
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers), "-f{$fromAddress}");

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'Unable to send email right now. Please email salesinq@ambstech.com or call +1 (346) 780-2220.']);
}

// Record successful request for rate limiting
$timestamps[] = $now;
@file_put_contents($rateFile, json_encode($timestamps), LOCK_EX);

respond(200, ['ok' => true]);
