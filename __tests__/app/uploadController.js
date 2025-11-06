const fs = require("fs");
const path = require("path");

class UploadController {
  constructor() {
    this.uploadPath = path.join(__dirname, "storage");
    if (!fs.existsSync(this.uploadPath)) fs.mkdirSync(this.uploadPath, { recursive: true });
  }

  upload(surat, berkas) {
    // 🔸 TC-03: semua field wajib diisi
    if (!surat || !berkas || !surat.name || !berkas.name) {
      return { success: false, message: "Lengkapi semua field unggahan" };
    }

    // 🔸 TC-02: validasi format dan ukuran
    for (let file of [surat, berkas]) {
      const ext = path.extname(file.name).toLowerCase();
      if (ext !== ".pdf") {
        return { success: false, message: "File harus PDF < 2MB" };
      }
      if (file.size > 2 * 1024 * 1024) {
        return { success: false, message: "File harus PDF < 2MB" };
      }
    }

    // 🔸 Simulasi upload sukses (TC-04)
    return {
      success: true,
      status: "Menunggu Verifikasi",
      message: "Berkas berhasil diunggah",
    };
  }
}

module.exports = UploadController;
