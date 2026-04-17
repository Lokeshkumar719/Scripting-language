<?php
include "config.php";

if(isset($_POST['add'])){
$name=$_POST['name'];
$email=$_POST['email'];
$course=$_POST['course'];
$marks=$_POST['marks'];

$conn->query("INSERT INTO students(name,email,course,marks)
VALUES('$name','$email','$course','$marks')");

header("Location: dashboard.php");
}
?>

<form method="POST">
<input name="name" placeholder="Name" required>
<input name="email" placeholder="Email" required>
<input name="course" placeholder="Course" required>
<input name="marks" placeholder="Marks" required>
<button name="add">Add</button>
</form>