const path = require("path");

class CutiSelangStudiController {
  ajukanCuti(surat, alasan) {
    if (!surat || !surat.name || !alasan) {
      return { success: false, message: "Lengkapi surat & alasan cuti" };
    }
    if (path.extname(surat.name).toLowerCase() !== ".pdf") {
      return { success: false, message: "File harus PDF" };
    }
    return { success: true, status: "Menunggu Verifikasi" };
  }

  adminPersetujuan(status) {
    if (status === "Disetujui") {
      return { success: true, message: "Cuti disetujui" };
    }
    return { success: false, message: "Cuti ditolak" };
  }
}

module.exports = CutiSelangStudiController;
