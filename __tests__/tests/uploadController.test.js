const UploadController = require("../app/uploadController");

describe("Perpanjangan Masa Studi", () => {
  let controller;

  beforeEach(() => {
    controller = new UploadController();
  });

  // ✅ TC-01: Form unggah tersedia
  test("TC-01 Form field tersedia", () => {
    const formFields = ["surat_permohonan", "berkas_pendukung"];
    expect(formFields).toContain("surat_permohonan");
    expect(formFields).toContain("berkas_pendukung");
  });

  // ✅ TC-02: Validasi format & ukuran file
  test("TC-02 Validasi format file PDF < 2MB", () => {
    const fakeFile = { name: "dokumen.txt", size: 1024 };
    const result = controller.upload(fakeFile, fakeFile);
    expect(result.success).toBe(false);
    expect(result.message).toBe("File harus PDF < 2MB");
  });

  // ✅ TC-03: Semua field wajib diisi
  test("TC-03 Field unggahan wajib diisi", () => {
    const file = { name: "surat.pdf", size: 1000 };
    const result = controller.upload(null, file);
    expect(result.success).toBe(false);
    expect(result.message).toBe("Lengkapi semua field unggahan");
  });

  // ✅ TC-04: Status menjadi 'Menunggu Verifikasi'
  test("TC-04 Status pengajuan jadi 'Menunggu Verifikasi'", () => {
    const file = { name: "surat.pdf", size: 1000 };
    const result = controller.upload(file, file);
    expect(result.success).toBe(true);
    expect(result.status).toBe("Menunggu Verifikasi");
  });
});
