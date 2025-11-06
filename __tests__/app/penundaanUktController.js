const path = require("path");

class PenundaanUktController {
  ajukanPenundaan(surat, alasan) {
    if (!surat || !surat.name || !alasan) {
      return { success: false, message: "Lengkapi berkas dan alasan" };
    }
    if (path.extname(surat.name).toLowerCase() !== ".pdf") {
      return { success: false, message: "File harus format PDF" };
    }
    return { success: true, status: "Menunggu Persetujuan" };
  }

  adminVerifikasi(status) {
    if (status === "Disetujui") {
      return { success: true, message: "Penundaan UKT disetujui" };
    }
    return { success: false, message: "Penundaan UKT ditolak" };
  }
}

module.exports = PenundaanUktController;
