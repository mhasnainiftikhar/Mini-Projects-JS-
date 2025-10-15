const qrText = document.getElementById("qr-text");
const sizes = document.getElementById("sizes");
const generateBtn = document.getElementById("generate");
const downloadBtn = document.getElementById("download");
const qrBody = document.getElementById("qr-body");

let qrCode;

function generateQRCode() {
  const text = qrText.value.trim();
  const size = parseInt(sizes.value);

  if (!text) {
    alert("Please enter text or URL!");
    return;
  }

  // Clear previous QR
  qrBody.innerHTML = "";

  // Generate new QR with dynamic size
  qrCode = new QRCode(qrBody, {
    text: text,
    width: size,
    height: size,
    colorDark: "#090909ff",
    colorLight: "#fbf9f9ff",
  });

  // Enable download link after short delay
  setTimeout(() => {
    const img = qrBody.querySelector("img");
    if (img) {
      downloadBtn.href = img.src;
    } else {
      const canvas = qrBody.querySelector("canvas");
      downloadBtn.href = canvas.toDataURL("image/png");
    }
  }, 300);
}

generateBtn.addEventListener("click", generateQRCode);
sizes.addEventListener("change", generateQRCode);
