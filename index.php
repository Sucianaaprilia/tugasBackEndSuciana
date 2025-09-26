<?php
require "Form.php";

// Buat form baru, submit ke proses.php
$form = new Form("proses.php", "POST");

echo "<h2>Form Input Produk / Jasa / Layanan</h2>";

// Input text
$form->inputText("nama_produk", "Nama Produk/Jasa/Layanan");

// Input password
$form->inputPassword("password", "Password Akses");

// Input radio
$form->inputRadio("kategori", "Kategori", [
    "produk" => "Produk",
    "jasa" => "Jasa",
    "layanan" => "Layanan"
]);

// Input checkbox
$form->inputCheckbox("fitur", "Fitur Tambahan", [
    "garansi" => "Garansi",
    "custom" => "Custom",
    "support" => "Support 24/7"
]);

// Input dropdown/select
$form->inputSelect("status", "Status", [
    "aktif" => "Aktif",
    "nonaktif" => "Nonaktif"
]);

// Input textarea
$form->inputTextarea("deskripsi", "Deskripsi Produk");

// Tombol submit
$form->submit("Simpan Data");

// Tutup form
$form->close();
?>
