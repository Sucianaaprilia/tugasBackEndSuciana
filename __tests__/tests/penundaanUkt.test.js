const PenundaanUktController = require("../app/penundaanUktController");

describe("Penundaan Pembayaran UKT", () => {
  let controller;

  beforeEach(() => {
    controller = new PenundaanUktController();
  });

  test("TC-07: Mahasiswa wajib upload surat permohonan & isi alasan", () => {
    const result = controller.ajukanPenundaan(null, "");
    expect(result.success).toBe(false);
  });

  test("TC-08: Validasi file harus PDF", () => {
    const surat = { name: "permohonan.docx" };
    const result = controller.ajukanPenundaan(surat, "Kesulitan finansial");
    expect(result.message).toBe("File harus format PDF");
  });

  test("TC-09: Status awal menjadi 'Menunggu Persetujuan'", () => {
    const surat = { name: "permohonan.pdf" };
    const result = controller.ajukanPenundaan(surat, "Kesulitan finansial");
    expect(result.status).toBe("Menunggu Persetujuan");
  });
});
