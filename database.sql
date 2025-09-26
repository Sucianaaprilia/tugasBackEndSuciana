CREATE DATABASE db_produk;

USE db_produk;

CREATE TABLE produk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    kategori ENUM('produk','jasa','layanan'),
    fitur TEXT,
    status ENUM('aktif','nonaktif'),
    deskripsi TEXT
);
