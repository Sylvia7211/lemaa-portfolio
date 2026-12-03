<?php
/**
 * Create Placeholder Images for Portfolio
 * This script creates simple placeholder JPEG images
 */

$imagesDir = __DIR__ . '/assets/images/';
if (!is_dir($imagesDir)) {
    mkdir($imagesDir, 0755, true);
}

// Create placeholder images
$placeholders = [
    'slide2.jpg' => ['color' => [0, 168, 232], 'text' => 'Pharmacy'],
    'slide3.jpg' => ['color' => [0, 199, 183], 'text' => 'Community'],
    'kabarak.jpg' => ['color' => [108, 91, 127], 'text' => 'Kabarak'],
];

foreach ($placeholders as $filename => $config) {
    $filepath = $imagesDir . $filename;
    
    if (file_exists($filepath)) {
        echo "✓ $filename already exists\n";
        continue;
    }
    
    // Create image
    $width = 500;
    $height = 500;
    
    if (strpos($filename, 'kabarak') !== false) {
        $width = 600;
        $height = 300;
    }
    
    $image = imagecreatetruecolor($width, $height);
    
    // Allocate color
    $color = imagecolorallocate($image, $config['color'][0], $config['color'][1], $config['color'][2]);
    $textColor = imagecolorallocate($image, 255, 255, 255);
    
    // Fill background
    imagefilledrectangle($image, 0, 0, $width, $height, $color);
    
    // Add text
    $text = $config['text'];
    $fontPath = __DIR__ . '/assets/fonts/arial.ttf';
    if (!file_exists($fontPath)) {
        // Use built-in font if TTF not available
        imagestring($image, 5, $width/2 - 30, $height/2 - 8, $text, $textColor);
    } else {
        imagettftext($image, 24, 0, $width/2 - 80, $height/2, $textColor, $fontPath, $text);
    }
    
    // Save as JPEG
    imagejpeg($image, $filepath, 90);
    imagedestroy($image);
    
    echo "✓ Created: $filename\n";
}

echo "\nImages created successfully!\n";
echo "Directory: $imagesDir\n";
echo "\nContents:\n";
$files = scandir($imagesDir);
foreach ($files as $file) {
    if ($file !== '.' && $file !== '..') {
        $size = filesize($imagesDir . $file) / 1024;
        echo "  - $file (" . round($size, 1) . " KB)\n";
    }
}
?>
