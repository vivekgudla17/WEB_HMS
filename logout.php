<?php
session_start();

// Destroy all session data
session_unset();
session_destroy();

// Redirect to login page
header("Location: loginpagepatient.html"); // or your patient login page
exit();
?>
