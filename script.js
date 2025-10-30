const uploadInput = document.getElementById("upload");
const widthInput = document.getElementById("width");
const heightInput = document.getElementById("height");
const resizeBtn = document.getElementById("resizeBtn");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const downloadLink = document.getElementById("downloadLink");

let img = new Image();

uploadInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (event) {
    img.onload = function () {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      widthInput.value = img.width;
      heightInput.value = img.height;
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

resizeBtn.addEventListener("click", () => {
  const newWidth = parseInt(widthInput.value);
  const newHeight = parseInt(heightInput.value);
  if (!newWidth || !newHeight) {
    alert("Please enter valid dimensions.");
    return;
  }

  const offscreenCanvas = document.createElement("canvas");
  offscreenCanvas.width = newWidth;
  offscreenCanvas.height = newHeight;
  const offCtx = offscreenCanvas.getContext("2d");
  offCtx.drawImage(img, 0, 0, newWidth, newHeight);

  canvas.width = newWidth;
  canvas.height = newHeight;
  ctx.drawImage(img, 0, 0, newWidth, newHeight);

  const resizedDataURL = offscreenCanvas.toDataURL("image/png");
  downloadLink.href = resizedDataURL;
  downloadLink.style.display = "inline-block";
});
