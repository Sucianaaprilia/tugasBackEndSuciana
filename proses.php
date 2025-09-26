<?php
require "config.php"; // koneksi database

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama      = $_POST['nama_produk'];
    $password  = password_hash($_POST['password'], PASSWORD_DEFAULT); // hash biar aman
    $kategori  = $_POST['kategori'];
    $fitur     = isset($_POST['fitur']) ? implode(",", $_POST['fitur']) : ""; 
    $status    = $_POST['status'];
    $deskripsi = $_POST['deskripsi'];

    $sql = "INSERT INTO produk (nama, password, kategori, fitur, status, deskripsi) 
            VALUES ('$nama', '$password', '$kategori', '$fitur', '$status', '$deskripsi')";

    if ($conn->query($sql) === TRUE) {
        echo "<h2>✅ Data berhasil disimpan!</h2>";
        echo "<a href='index.php'>Kembali ke Form</a>";
    } else {
        echo "❌ Error: " . $conn->error;
    }
}
?>
