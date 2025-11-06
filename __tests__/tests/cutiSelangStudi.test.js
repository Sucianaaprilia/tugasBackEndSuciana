const CutiSelangStudiController = require("../app/cutiSelangStudiController");

describe("Cuti / Selang Studi", () => {
  let controller;

  beforeEach(() => {
    controller = new CutiSelangStudiController();
  });

  test("TC-10: Form wajib isi surat dan alasan", () => {
    const result = controller.ajukanCuti(null, "");
    expect(result.success).toBe(false);
  });

  test("TC-11: Admin dapat menyetujui pengajuan cuti", () => {
    const result = controller.adminPersetujuan("Disetujui");
    expect(result.message).toBe("Cuti disetujui");
  });
});
