<?php
session_start();
include "config.php";

if(!isset($_SESSION['user'])){
header("Location: login.php");
}
?>

<h2>Welcome <?php echo $_SESSION['user']; ?></h2>
<a href="add_student.php">Add Student</a>
<a href="logout.php">Logout</a>

<table border="1">
<tr>
<th>Name</th><th>Email</th><th>Course</th><th>Marks</th><th>Actions</th>
</tr>

<?php
$result=$conn->query("SELECT * FROM students");
while($row=$result->fetch_assoc()){
echo "<tr>
<td>{$row['name']}</td>
<td>{$row['email']}</td>
<td>{$row['course']}</td>
<td>{$row['marks']}</td>
<td>
<a href='edit_student.php?id={$row['id']}'>Edit</a>
<a href='delete_student.php?id={$row['id']}'>Delete</a>
</td>
</tr>";
}
?>
</table>