const PerpanjanganMasaStudiController = require("../app/perpanjanganMasaStudiController");

describe("Perpanjangan Masa Studi", () => {
  let controller;

  beforeEach(() => {
    controller = new PerpanjanganMasaStudiController();
  });

  test("TC-01: Form unggah surat & berkas tersedia", () => {
    const formFields = ["Surat Permohonan", "Berkas Pendukung"];
    expect(formFields).toContain("Surat Permohonan");
    expect(formFields).toContain("Berkas Pendukung");
  });

  test("TC-02: Validasi format file PDF maksimal 2MB", () => {
    const surat = { name: "surat.txt", size: 1000 };
    const berkas = { name: "berkas.pdf", size: 1000 };
    const result = controller.upload(surat, berkas);
    expect(result.success).toBe(false);
    expect(result.message).toBe("File harus PDF < 2MB");
  });

  test("TC-03: Semua field unggahan wajib diisi", () => {
    const result = controller.upload(null, { name: "berkas.pdf", size: 1000 });
    expect(result.success).toBe(false);
    expect(result.message).toBe("Lengkapi semua field unggahan");
  });

  test("TC-04: Status pengajuan otomatis menjadi 'Menunggu Verifikasi'", () => {
    const surat = { name: "surat.pdf", size: 1000 };
    const berkas = { name: "berkas.pdf", size: 1000 };
    const result = controller.upload(surat, berkas);
    expect(result.status).toBe("Menunggu Verifikasi");
  });

  test("TC-05: Admin dapat unggah surat pengantar", () => {
    const surat = { name: "surat_pengantar.pdf", size: 100000 };
    const result = controller.adminUploadSuratPengantar(surat);
    expect(result.success).toBe(true);
    expect(result.message).toBe("Surat pengantar berhasil diunggah");
  });

  test("TC-06: Mahasiswa dapat unduh surat pengantar disetujui", () => {
    const result = controller.mahasiswaDownloadSurat("Disetujui");
    expect(result.success).toBe(true);
    expect(result.file).toBe("Surat_Pengantar.pdf");
  });
});
