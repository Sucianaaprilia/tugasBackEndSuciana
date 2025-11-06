const path = require("path");

class PerpanjanganMasaStudiController {
  upload(surat, berkas) {
    // TC-03: Field wajib diisi
    if (!surat || !berkas || !surat.name || !berkas.name) {
      return { success: false, message: "Lengkapi semua field unggahan" };
    }

    // TC-02: Validasi PDF < 2MB
    for (let file of [surat, berkas]) {
      const ext = path.extname(file.name).toLowerCase();
      if (ext !== ".pdf" || file.size > 2 * 1024 * 1024) {
        return { success: false, message: "File harus PDF < 2MB" };
      }
    }

    return {
      success: true,
      status: "Menunggu Verifikasi",
      message: "Berkas berhasil diunggah",
    };
  }

  adminUploadSuratPengantar(file) {
    if (!file || !file.name) {
      return { success: false, message: "File surat pengantar wajib diisi" };
    }
    if (path.extname(file.name).toLowerCase() !== ".pdf") {
      return { success: false, message: "File harus PDF" };
    }
    return { success: true, message: "Surat pengantar berhasil diunggah" };
  }

  mahasiswaDownloadSurat(status) {
    if (status !== "Disetujui") {
      return { success: false, message: "Belum bisa diunduh" };
    }
    return { success: true, file: "Surat_Pengantar.pdf" };
  }
}

module.exports = PerpanjanganMasaStudiController;
