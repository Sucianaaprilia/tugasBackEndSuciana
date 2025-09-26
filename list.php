<?php
require "config.php";

// Ambil semua data dari tabel produk
$sql = "SELECT * FROM produk ORDER BY id DESC";
$result = $conn->query($sql);

echo "<h2>Daftar Produk / Jasa / Layanan</h2>";
echo "<a href='index.php'>+ Tambah Data Baru</a><br><br>";

if ($result->num_rows > 0) {
    echo "<table border='1' cellpadding='8' cellspacing='0'>";
    echo "<tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Kategori</th>
            <th>Fitur</th>
            <th>Status</th>
            <th>Deskripsi</th>
          </tr>";

    while ($row = $result->fetch_assoc()) {
        echo "<tr>";
        echo "<td>" . $row['id'] . "</td>";
        echo "<td>" . $row['nama'] . "</td>";
        echo "<td>" . $row['kategori'] . "</td>";
        echo "<td>" . $row['fitur'] . "</td>";
        echo "<td>" . $row['status'] . "</td>";
        echo "<td>" . $row['deskripsi'] . "</td>";
        echo "</tr>";
    }

    echo "</table>";
} else {
    echo "Belum ada data.";
}
?>
