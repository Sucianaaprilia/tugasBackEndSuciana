// Validasi file PDF < 2MB
function validateFile(file) {
  if (!file) return false;
  const isPDF = file.type === "application/pdf";
  const isUnder2MB = file.size <= 2 * 1024 * 1024; // 2MB
  return isPDF && isUnder2MB;
}

module.exports = { validateFile };
