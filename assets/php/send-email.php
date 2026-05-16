<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $subject = $_POST['subject'];
    $message = $_POST['message'];

    // Your email address where you want to receive the messages
    $to = 'shariqmalick889@gmail.com';

    $headers = "From: $name <$email>" . "\r\n" .
               "Reply-To: $email" . "\r\n" .
               "X-Mailer: PHP/" . phpversion();
    
    $mailSent = mail($to, $subject, $message, $headers);

    if ($mailSent) {
        echo "Message sent successfully!";
    } else {
        echo "Failed to send message.";
    }
}
?>
