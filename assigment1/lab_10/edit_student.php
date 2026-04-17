<?php
include "config.php";

$id=$_GET['id'];
$data=$conn->query("SELECT * FROM students WHERE id=$id")->fetch_assoc();

if(isset($_POST['update'])){
$name=$_POST['name'];
$email=$_POST['email'];
$course=$_POST['course'];
$marks=$_POST['marks'];

$conn->query("UPDATE students SET 
name='$name', email='$email', course='$course', marks='$marks'
WHERE id=$id");

header("Location: dashboard.php");
}
?>

<form method="POST">
<input name="name" value="<?php echo $data['name']; ?>">
<input name="email" value="<?php echo $data['email']; ?>">
<input name="course" value="<?php echo $data['course']; ?>">
<input name="marks" value="<?php echo $data['marks']; ?>">
<button name="update">Update</button>
</form>